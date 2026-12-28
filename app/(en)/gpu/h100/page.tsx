import GpuPage from "@/components/site/gpu-page";
import { gpuMetadata } from "@/components/site/gpu-copy";
import { gpuData } from "@/components/site/gpu-data";

const gpu = gpuData["h100"];

export const metadata = gpuMetadata("en", "h100", gpu.name, gpu.memory);

export default function Page() {
  return <GpuPage gpu={gpu} locale="en" />;
}
