"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon, RotateIcon } from "@/components/icons";

interface ComputeNodeViewerProps {
  open: boolean;
  onClose: () => void;
}

interface ViewerController {
  reset: () => void;
  space: (value: number) => void;
  dispose: () => void;
}

export function ComputeNodeViewer({ open, onClose }: ComputeNodeViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<ViewerController | null>(null);
  const loadingRef = useRef(false);
  const mountedRef = useRef(true);
  const closeTimerRef = useRef<number | null>(null);

  const [statusText, setStatusText] = useState("Loading 3D model…");
  const [statusHidden, setStatusHidden] = useState(false);
  const [viewerReady, setViewerReady] = useState(false);
  const [spacing, setSpacing] = useState(35);

  const requestClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || dialog.hasAttribute("data-closing")) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 140 : 200;

    dialog.setAttribute("data-closing", "true");
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      dialog.removeAttribute("data-closing");
      if (dialog.open) {
        dialog.close();
      }
    }, duration);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      dialog.removeAttribute("data-closing");
      if (!dialog.open) {
        dialog.showModal();
      }
      document.documentElement.style.overflow = "hidden";

      if (!controllerRef.current && !loadingRef.current) {
        loadingRef.current = true;
        setStatusHidden(false);
        setStatusText("Loading 3D model…");

        (async () => {
          try {
            const container = viewportRef.current;
            if (!container) return;

            const [THREE, { GLTFLoader }, { OrbitControls }, { RoomEnvironment }] =
              await Promise.all([
                import("three"),
                import("three/examples/jsm/loaders/GLTFLoader.js"),
                import("three/examples/jsm/controls/OrbitControls.js"),
                import("three/examples/jsm/environments/RoomEnvironment.js"),
              ]);

            const gltf = await new GLTFLoader().loadAsync(
              "/assets/hardware/server.glb",
            );
            if (!mountedRef.current) return;

            const renderer = new THREE.WebGLRenderer({
              antialias: true,
              alpha: true,
            });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.15;

            const scene = new THREE.Scene();
            const pmrem = new THREE.PMREMGenerator(renderer);
            const roomEnv = new RoomEnvironment();
            const envRT = pmrem.fromScene(roomEnv, 0.04);
            scene.environment = envRT.texture;
            pmrem.dispose();
            roomEnv.dispose();
            scene.add(gltf.scene);

            const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.6);
            keyLight.position.set(3, 8, 5);
            scene.add(keyLight);

            const fillLight = new THREE.DirectionalLight(0xe3ecff, 1.5);
            fillLight.position.set(-5, 3, -2);
            scene.add(fillLight);

            const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100);
            const canvas = renderer.domElement;
            canvas.tabIndex = 0;
            canvas.setAttribute(
              "aria-label",
              "Interactive compute node. Use arrow keys to rotate and plus or minus to zoom.",
            );

            const controls = new OrbitControls(camera, canvas);
            controls.enablePan = false;
            controls.minDistance = 4;
            controls.maxDistance = 25;

            const target = new THREE.Vector3(0, 1.69, 0);
            const dir = new THREE.Vector3(6.25, 5.91, 9.5).normalize();

            const render = () => {
              if (container.clientWidth && container.clientHeight) {
                renderer.render(scene, camera);
              }
            };

            const reset = () => {
              const dist = Math.max(11.4, 11.8 / camera.aspect);
              camera.position.copy(target).addScaledVector(dir, dist);
              controls.target.copy(target);
              controls.update();
              render();
            };

            const resize = () => {
              if (!container.clientWidth || !container.clientHeight) return;
              camera.aspect = container.clientWidth / container.clientHeight;
              camera.updateProjectionMatrix();
              renderer.setSize(
                container.clientWidth,
                container.clientHeight,
                false,
              );
              render();
            };

            controls.addEventListener("change", render);

            const onCanvasKeyDown = (event: KeyboardEvent) => {
              if (
                ![
                  "ArrowLeft",
                  "ArrowRight",
                  "ArrowUp",
                  "ArrowDown",
                  "+",
                  "=",
                  "-",
                ].includes(event.key)
              ) {
                return;
              }
              event.preventDefault();
              const spherical = new THREE.Spherical().setFromVector3(
                camera.position.clone().sub(controls.target),
              );
              if (event.key === "ArrowLeft") spherical.theta -= 0.12;
              if (event.key === "ArrowRight") spherical.theta += 0.12;
              if (event.key === "ArrowUp") spherical.phi -= 0.12;
              if (event.key === "ArrowDown") spherical.phi += 0.12;
              if (event.key === "+" || event.key === "=") spherical.radius *= 0.9;
              if (event.key === "-") spherical.radius /= 0.9;
              spherical.radius = THREE.MathUtils.clamp(
                spherical.radius,
                controls.minDistance,
                controls.maxDistance,
              );
              spherical.makeSafe();
              camera.position
                .setFromSpherical(spherical)
                .add(controls.target);
              controls.update();
            };

            canvas.addEventListener("keydown", onCanvasKeyDown);
            container.append(canvas);

            resize();
            reset();

            const ro = new ResizeObserver(resize);
            ro.observe(container);

            const topObj = gltf.scene.getObjectByName("top");
            const bottomObj = gltf.scene.getObjectByName("bottom");
            const topY = topObj ? topObj.position.y : 0;
            const bottomY = bottomObj ? bottomObj.position.y : 0;

            const space = (value: number) => {
              const delta = (value - 35) * 0.009;
              if (topObj) topObj.position.y = topY + delta;
              if (bottomObj) bottomObj.position.y = bottomY - delta;
              render();
            };

            controllerRef.current = {
              reset,
              space,
              dispose: () => {
                ro.disconnect();
                canvas.removeEventListener("keydown", onCanvasKeyDown);
                controls.dispose();
                envRT.dispose();
                renderer.dispose();
                canvas.remove();
              },
            };

            setStatusHidden(true);
            setViewerReady(true);
          } catch {
            setStatusText(
              "3D is unavailable in this browser. Showing the studio render.",
            );
            setViewerReady(false);
          } finally {
            loadingRef.current = false;
          }
        })();
      }
    } else if (dialog.open) {
      requestClose();
    }
  }, [open, requestClose]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      document.documentElement.style.overflow = "";
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, []);

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      requestClose();
    }
  };

  const handleCancel = (event: React.SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    requestClose();
  };

  const handleCloseEvent = () => {
    document.documentElement.style.overflow = "";
    dialogRef.current?.removeAttribute("data-closing");
    onClose();
  };

  const handleSpacingChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(event.target.value);
    setSpacing(val);
    controllerRef.current?.space(val);
  };

  const handleReset = () => {
    setSpacing(35);
    controllerRef.current?.space(35);
    controllerRef.current?.reset();
  };

  return (
    <dialog
      ref={dialogRef}
      id="viewer"
      aria-labelledby="view-title"
      onClick={handleDialogClick}
      onCancel={handleCancel}
      onClose={handleCloseEvent}
    >
      <div className="view-head">
        <div>
          <p className="eyebrow">
            <i className="section-mark" />
            Hardware viewer
          </p>
          <h2 id="view-title">
            Compute node<span className="accent">.</span>
          </h2>
        </div>
        <button
          type="button"
          className="view-close"
          aria-label="Close 3D viewer"
          onClick={requestClose}
        >
          <CloseIcon />
        </button>
      </div>
      <div id="viewport" ref={viewportRef}>
        <img
          src="/assets/hardware/server.webp"
          alt="Vertex server assembly"
          hidden={viewerReady}
        />
        <p id="view-status" role="status" hidden={statusHidden}>
          {statusText}
        </p>
      </div>
      <div className="view-bar">
        <span className="orbit-help">Drag to orbit · Scroll to zoom</span>
        <label className="layer-control" htmlFor="layer-spacing">
          Layer spacing
          <input
            id="layer-spacing"
            type="range"
            min={0}
            max={100}
            value={spacing}
            disabled={!viewerReady}
            onChange={handleSpacingChange}
          />
        </label>
        <button
          type="button"
          id="reset-view"
          disabled={!viewerReady}
          onClick={handleReset}
        >
          <RotateIcon />
          Reset view
        </button>
      </div>
    </dialog>
  );
}
