import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Redirect to the POS system HTML file
    window.location.href = "/pos.html";
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">JTHMAP SMU Chapter POS System</h1>
        <p className="text-xl text-muted-foreground">Redirecting to POS system...</p>
      </div>
    </div>
  );
};

export default Index;