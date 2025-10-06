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
    title: "Python Programming Fundamentals",
    description: "Learn programming from scratch using Python language",
    instructor: "Ahmed Mohamed",
    duration: "8 weeks",
    students: 1234,
    rating: 4.8,
    level: "Beginner",
    price: "$99"
  },
  {
    id: 2,
    title: "Frontend Development with React",
    description: "Master modern user interface development",
    instructor: "Sarah Ahmed",
    duration: "10 weeks",
    students: 987,
    rating: 4.9,
    level: "Intermediate",
    price: "$149"
  },
  {
    id: 3,
    title: "UI/UX Design Masterclass",
    description: "Learn professional user experience design",
    instructor: "Mohamed Ali",
    duration: "6 weeks",
    students: 756,
    rating: 4.7,
    level: "Beginner",
    price: "$79"
  },
  {
    id: 4,
    title: "Artificial Intelligence & Machine Learning",
    description: "Explore the world of artificial intelligence",
    instructor: "Layla Hassan",
    duration: "12 weeks",
    students: 543,
    rating: 4.9,
    level: "Advanced",
    price: "$199"
  },
  {
    id: 5,
    title: "Embedded Systems Programming",
    description: "Master microcontroller programming and IoT development",
    instructor: "Omar Khaled",
    duration: "14 weeks",
    students: 432,
    rating: 4.8,
    level: "Advanced",
    price: "$179"
  },
  {
    id: 6,
    title: "C++ Programming Complete Course",
    description: "Comprehensive C++ programming from basics to advanced",
    instructor: "Fatima Ali",
    duration: "16 weeks",
    students: 678,
    rating: 4.9,
    level: "Intermediate",
    price: "$129"
  },
  {
    id: 7,
    title: "Modern Frontend Development",
    description: "Learn HTML5, CSS3, JavaScript, and modern frameworks",
    instructor: "Hassan Ibrahim",
    duration: "12 weeks",
    students: 892,
    rating: 4.8,
    level: "Beginner",
    price: "$119"
  }
];

const Courses = () => {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredCourses = selectedLevel === "All" 
    ? mockCourses 
    : mockCourses.filter(course => course.level === selectedLevel);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Explore Our Courses
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from a wide range of educational courses designed specifically for you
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
                  <span>{course.students} students</span>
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
                  Enroll Now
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
