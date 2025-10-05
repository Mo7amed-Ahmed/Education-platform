import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, User } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-r from-primary to-accent p-2 rounded-lg">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              منصة التعليم
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/courses" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <BookOpen className="h-4 w-4" />
              الكورسات
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>
              تسجيل الدخول
            </Button>
            <Button variant="hero" size="sm" onClick={() => navigate("/auth")}>
              <User className="h-4 w-4" />
              إنشاء حساب
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
