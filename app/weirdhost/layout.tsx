import type { Metadata } from "next";
import "@/components/sites/weirdhost/weirdhost.css";

export const metadata: Metadata = {
  title: {
    absolute: "Weirdhost – 한국 무료 마크 서버 호스팅",
  },
  description:
    "무료로 마인크래프트, 파이썬, Node.js 서버 호스팅을 시작하세요. 4GB 램, 15GB 스토리지, 독자적 서버 관리 패널 및 WRDefense 디도스 방어 제공.",
};

export default function WeirdhostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
