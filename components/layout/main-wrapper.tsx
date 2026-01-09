import { Header } from "./header";
import { Sidebar } from "./sidebar";

interface MainWrapperProps {
  children: React.ReactNode;
}

export function MainWrapper({ children }: MainWrapperProps) {
  return (
    <div className="main-wrapper">
      <Header />
      <Sidebar />
      {children}
    </div>
  );
}

