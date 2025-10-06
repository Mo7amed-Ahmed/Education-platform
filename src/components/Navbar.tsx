import { Link } from "react-router-dom";
import { GraduationCap, BookOpen } from "lucide-react";

const Navbar = () => {

  return (
    <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="bg-gradient-to-r from-primary to-accent p-2 rounded-lg">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              EduPlatform
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/courses" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <BookOpen className="h-4 w-4" />
              Courses
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {/* تم حذف أزرار تسجيل الدخول وإنشاء حساب */}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
