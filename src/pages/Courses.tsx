import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import { BookOpen, Clock, Users, Star } from "lucide-react";
import coursePlaceholder from "@/assets/course-placeholder.jpg";

interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  students: number;
  rating: number;
  level: string;
  price: string;
}

const mockCourses: Course[] = [
  {
    id: 1,
    title: "أساسيات البرمجة مع Python",
    description: "تعلم البرمجة من الصفر باستخدام لغة Python",
    instructor: "أحمد محمد",
    duration: "8 أسابيع",
    students: 1234,
    rating: 4.8,
    level: "مبتدئ",
    price: "599 جنيه"
  },
  {
    id: 2,
    title: "تطوير المواقع بـ React",
    description: "احترف تطوير واجهات المستخدم الحديثة",
    instructor: "سارة أحمد",
    duration: "10 أسابيع",
    students: 987,
    rating: 4.9,
    level: "متوسط",
    price: "799 جنيه"
  },
  {
    id: 3,
    title: "تصميم واجهات المستخدم UI/UX",
    description: "تعلم تصميم تجربة مستخدم احترافية",
    instructor: "محمد علي",
    duration: "6 أسابيع",
    students: 756,
    rating: 4.7,
    level: "مبتدئ",
    price: "499 جنيه"
  },
  {
    id: 4,
    title: "الذكاء الاصطناعي والتعلم الآلي",
    description: "استكشف عالم الذكاء الاصطناعي",
    instructor: "ليلى حسن",
    duration: "12 أسبوع",
    students: 543,
    rating: 4.9,
    level: "متقدم",
    price: "999 جنيه"
  },
];

const Courses = () => {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<string>("الكل");
  const levels = ["الكل", "مبتدئ", "متوسط", "متقدم"];

  const filteredCourses = selectedLevel === "الكل" 
    ? mockCourses 
    : mockCourses.filter(course => course.level === selectedLevel);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            استكشف الكورسات
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            اختر من مجموعة واسعة من الكورسات التعليمية المصممة خصيصاً لك
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-8">
          {levels.map((level) => (
            <Button
              key={level}
              variant={selectedLevel === level ? "default" : "outline"}
              onClick={() => setSelectedLevel(level)}
              className="transition-all"
            >
              {level}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card 
              key={course.id} 
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                <img 
                  src={coursePlaceholder} 
                  alt={course.title}
                  className="w-full h-full object-cover opacity-80"
                />
                <Badge className="absolute top-4 right-4 bg-primary/90 text-primary-foreground">
                  {course.level}
                </Badge>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl line-clamp-2">{course.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {course.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{course.students} طالب</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{course.rating}</span>
                </div>
                <div className="pt-2">
                  <p className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {course.price}
                  </p>
                </div>
              </CardContent>
              
              <CardFooter>
                <Button 
                  variant="hero" 
                  className="w-full"
                  onClick={() => navigate(`/enrollment?courseId=${course.id}`)}
                >
                  <BookOpen className="h-4 w-4" />
                  اشترك الآن
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Courses;
