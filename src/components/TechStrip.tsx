import {
  DockerBrandIcon,
  NginxBrandIcon,
  NodejsBrandIcon,
  PythonBrandIcon,
  UbuntuBrandIcon,
} from "@/components/icons";

export function TechStrip() {
  return (
    <div className="techstrip">
      <div className="shell techrow">
        <span className="strip-label">Deploy with</span>
        <span className="techbrand">
          <DockerBrandIcon />
          Docker
        </span>
        <span className="techbrand">
          <UbuntuBrandIcon />
          Ubuntu
        </span>
        <span className="techbrand">
          <NodejsBrandIcon />
          Node.js
        </span>
        <span className="techbrand">
          <PythonBrandIcon />
          Python
        </span>
        <span className="techbrand">
          <NginxBrandIcon />
          NGINX
        </span>
      </div>
    </div>
  );
}
