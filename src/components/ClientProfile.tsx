import { Card } from "@/components/ui/card";
import { Wallet, TrendingUp, Plane, Car, UtensilsCrossed, ArrowRight } from "lucide-react";

interface ClientProfileProps {
  userName: string;
}

const ClientProfile = ({ userName }: ClientProfileProps) => {
  const profileData = {
     name: `${userName}, 21, Шымкент`,
     balance: "₸180,000",
     monthlyExpenses: "₸210,000",
     categories: {
       flights: { amount: "₸125,000", percentage: 59 },
       taxis: { amount: "₸24,000", percentage: 11 },
       food: { amount: "₸36,000", percentage: 17 }
     },
     transfers: "1–2 в месяц, ₸15,000–20,000 каждая",
     travelFrequency: "Авиабилеты 2 раза в месяц"
  };

  const stats = [
     {
       icon: <Wallet className="w-6 h-6" />,
       label: "Средний Баланс",
       value: profileData.balance,
       color: "text-accent"
     },
     {
       icon: <TrendingUp className="w-6 h-6" />,
       label: "Ежемесячные Траты", 
       value: profileData.monthlyExpenses,
       color: "text-white"
     }
  ];

  const categories = [
     {
       icon: <Plane className="w-8 h-8" />,
       category: "Авиабилеты",
       amount: profileData.categories.flights.amount,
       percentage: profileData.categories.flights.percentage,
       color: "bg-accent"
     },
     {
       icon: <Car className="w-8 h-8" />,
       category: "Такси",
       amount: profileData.categories.taxis.amount,
       percentage: profileData.categories.taxis.percentage,
       color: "bg-orange-500"
     },
     {
       icon: <UtensilsCrossed className="w-8 h-8" />,
       category: "Еда",
       amount: profileData.categories.food.amount,
       percentage: profileData.categories.food.percentage,
       color: "bg-blue-500"
     }
  ];

  return (
    <section className="section-spacing bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
             <h2 className="text-heading text-white mb-4">
               Ваш Профиль Трат
             </h2>
             <p className="text-subheading">
               На основе анализа вашего финансового поведения
             </p>
          </div>

          {/* Profile Overview */}
          <Card className="card-banking p-8 mb-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">
                {profileData.name}
              </h3>
              <p className="text-muted-foreground">
                {profileData.travelFrequency} | {profileData.transfers}
              </p>
            </div>

            {/* Key Stats */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                  <div className="text-accent">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Spending Categories */}
          <Card className="card-banking p-8">
             <h3 className="text-xl font-semibold text-white mb-6 text-center">
               Ежемесячная Разбивка Трат
             </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {categories.map((category, index) => (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center text-white mx-auto mb-4 banking-card-tilt`}>
                    {category.icon}
                  </div>
                  <h4 className="font-semibold text-white mb-2">{category.category}</h4>
                  <p className="stats-counter text-2xl mb-1">{category.amount}</p>
                   <p className="text-sm text-muted-foreground">{category.percentage}% от общего</p>
                </div>
              ))}
            </div>

            {/* Key Insight */}
            <div className="mt-8 p-6 bg-accent/10 rounded-lg border border-accent/20">
               <div className="flex items-center gap-3 text-accent">
                 <ArrowRight className="w-5 h-5" />
                 <p className="font-semibold">Ключевое Наблюдение</p>
               </div>
               <p className="text-white mt-2">
                 Транспорт и путешествия составляют <span className="font-bold text-accent">70%</span> ваших ежемесячных трат. 
                 Travel Card идеально подходит вашему образу жизни.
               </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ClientProfile;