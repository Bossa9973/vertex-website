import { ConsoleIcon } from "@/components/icons";

export function StartBand() {
  return (
    <div className="start-band">
      <div className="shell start-inner">
        <h2>
          Make room for your next build<span>.</span>
        </h2>
        <a className="btn dark" href="https://dash.vertexnodes.top">
          <ConsoleIcon />
          Start hosting free
        </a>
      </div>
    </div>
  );
}
