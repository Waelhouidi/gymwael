import { motion } from "framer-motion";
import { Shield, Lock, Key, UserCheck } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { CodeBlock } from "@/components/presentation/CodeBlock";
import { useNavigate } from "react-router-dom";

const jwtFlow = `// JWT Generation at Login
var tokenHandler = new JwtSecurityTokenHandler();
var key = Encoding.ASCII.GetBytes(_appSettings.Secret);

var tokenDescriptor = new SecurityTokenDescriptor
{
    Subject = new ClaimsIdentity(new[] {
        new Claim("userId", user.Id.ToString()),
        new Claim(ClaimTypes.Role, user.Role),
        new Claim(ClaimTypes.Email, user.Email)
    }),
    Expires = DateTime.UtcNow.AddHours(2),
    SigningCredentials = new SigningCredentials(
        new SymmetricSecurityKey(key),
        SecurityAlgorithms.HmacSha256Signature
    )
};

var token = tokenHandler.CreateToken(tokenDescriptor);
return tokenHandler.WriteToken(token);`;

const features = [
  {
    icon: Key,
    title: "JWT Authentication",
    points: [
      "Token génération au login",
      "Claims: userId, role, email",
      "Expiration: 2 heures",
      "Signature: HS256",
    ],
  },
  {
    icon: UserCheck,
    title: "Role-Based Access Control",
    points: [
      "4 rôles: Client, Coach, Admin, System",
      "[Authorize(Roles = \"Admin\")]",
      "Policies granulaires",
      "Permissions différenciées",
    ],
  },
];

export const Security = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Sécurité & Authentification" 
        subtitle="JWT + RBAC - Protection Multi-Niveaux"
        icon={Shield}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeBlock
            code={jwtFlow}
            language="csharp"
            title="JWT Token Generation"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          {features.map((feature, index) => (
            <div key={feature.title} className="p-6 rounded-xl border border-primary/30 bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gradient">{feature.title}</h3>
              </div>
              <ul className="space-y-2">
                {feature.points.map((point, idx) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.2 + idx * 0.1 }}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span className="text-accent mt-0.5">•</span>
                    <span className="text-muted-foreground">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-8 grid grid-cols-4 gap-4"
      >
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <Lock className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-sm font-semibold">JWT Tokens</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <Shield className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-sm font-semibold">RBAC</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <Key className="w-8 h-8 text-secondary mx-auto mb-2" />
          <div className="text-sm font-semibold">Encryption</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <UserCheck className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-sm font-semibold">Authorization</div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={31} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/devops-demo")}
        onNext={() => navigate("/slides/payments")}
      />
    </SlideContainer>
  );
};
