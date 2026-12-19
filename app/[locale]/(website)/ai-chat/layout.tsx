import LayoutComponent from "./components/layoutComponent";
interface AIChatLayoutProps {
  children: React.ReactNode;
}

export default function AIChatLayout({ children }: AIChatLayoutProps) {
  return (
    <div >
      <LayoutComponent>{children}</LayoutComponent>
    </div>
  );
}
