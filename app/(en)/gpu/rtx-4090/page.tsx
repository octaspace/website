import GpuPage from "@/components/site/gpu-page";
import { gpuMetadata } from "@/components/site/gpu-copy";
import { gpuData } from "@/components/site/gpu-data";

const gpu = gpuData["rtx-4090"];

export const metadata = gpuMetadata("en", "rtx-4090", gpu.name, gpu.memory);

export default function Page() {
  return <GpuPage gpu={gpu} locale="en" />;
}
