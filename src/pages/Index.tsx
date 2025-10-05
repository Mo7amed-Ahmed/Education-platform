import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import { BookOpen, Users, Award, TrendingUp, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-education.jpg";

const features = [
  {
    icon: BookOpen,
    title: "كورسات متنوعة",
    description: "مجموعة واسعة من الكورسات في مختلف المجالات"
  },
  {
    icon: Users,
    title: "مدربون محترفون",
    description: "تعلم من خبراء في مجالاتهم"
  },
  {
    icon: Award,
    title: "شهادات معتمدة",
    description: "احصل على شهادات معترف بها"
  },
  {
    icon: TrendingUp,
    title: "تعلم بالسرعة المناسبة",
    description: "تعلم في الوقت والمكان الذي يناسبك"
  }
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/20 to-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  ابدأ رحلتك التعليمية
                  <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    مع أفضل المدربين
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                  انضم إلى آلاف الطلاب واحصل على المهارات التي تحتاجها لتحقيق أهدافك المهنية
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={() => navigate("/courses")}
                  className="text-lg"
                >
                  استكشف الكورسات
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => navigate("/auth")}
                  className="text-lg"
                >
                  ابدأ مجاناً
                </Button>
              </div>

              <div className="flex gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    10K+
                  </p>
                  <p className="text-sm text-muted-foreground">طالب نشط</p>
                </div>
                <div>
                  <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    50+
                  </p>
                  <p className="text-sm text-muted-foreground">كورس متاح</p>
                </div>
                <div>
                  <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    95%
                  </p>
                  <p className="text-sm text-muted-foreground">نسبة الرضا</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
              <img 
                src={heroImage} 
                alt="التعليم الإلكتروني" 
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              لماذا تختار{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                منصتنا؟
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              نوفر لك أفضل تجربة تعليمية من خلال مجموعة من المميزات الفريدة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="border-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/50"
              >
                <CardHeader>
                  <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-lg w-fit mb-4">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="border-2 overflow-hidden">
            <div className="bg-gradient-to-r from-primary via-purple-600 to-accent p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                جاهز للبدء؟
              </h2>
              <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
                انضم إلينا اليوم واحصل على وصول فوري لجميع الكورسات
              </p>
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => navigate("/auth")}
                className="bg-white hover:bg-white/90 text-primary text-lg"
              >
                سجل الآن مجاناً
                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
