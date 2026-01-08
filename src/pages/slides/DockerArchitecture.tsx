import { motion } from "framer-motion";
import { Container } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { CodeBlock } from "@/components/presentation/CodeBlock";
import { useNavigate } from "react-router-dom";

const dockerfile = `FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 5000

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["JNBFitness.Api/JNBFitness.Api.csproj", "JNBFitness.Api/"]
RUN dotnet restore "JNBFitness.Api/JNBFitness.Api.csproj"
COPY . .
WORKDIR "/src/JNBFitness.Api"
RUN dotnet build -c Release -o /app/build

FROM build AS publish
RUN dotnet publish -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "JNBFitness.Api.dll"]`;

const dockerCompose = `version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - ConnectionStrings__DefaultConnection=Server=database;Database=jnbfitness;
    depends_on:
      - database

  database:
    image: mysql:8.0
    ports:
      - "3306:3306"
    environment:
      - MYSQL_ROOT_PASSWORD=root
      - MYSQL_DATABASE=jnbfitness
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:`;

export const DockerArchitecture = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Docker Architecture" 
        subtitle="Containerisation - Backend + Database"
        icon={Container}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeBlock
            code={dockerfile}
            language="dockerfile"
            title="Dockerfile - Backend .NET"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <CodeBlock
            code={dockerCompose}
            language="yaml"
            title="docker-compose.yml"
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-8 p-8 rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm"
      >
        <h3 className="text-xl font-bold text-gradient mb-6 text-center">Architecture Docker Compose</h3>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            <div className="p-6 rounded-xl border-2 border-accent/30 bg-accent/5">
              <h4 className="font-bold text-accent mb-2">Frontend (React)</h4>
              <p className="text-sm text-muted-foreground">Dev Server Port: 3000</p>
            </div>
            
            <div className="flex justify-center">
              <div className="text-primary text-2xl">↓ API Calls</div>
            </div>

            <div className="p-6 rounded-xl border-2 border-primary/30 bg-primary/5">
              <h4 className="font-bold text-primary mb-2">Backend (.NET API)</h4>
              <p className="text-sm text-muted-foreground">Container Port: 5000</p>
            </div>
            
            <div className="flex justify-center">
              <div className="text-secondary text-2xl">↓ SQL Queries</div>
            </div>

            <div className="p-6 rounded-xl border-2 border-secondary/30 bg-secondary/5">
              <h4 className="font-bold text-secondary mb-2">Database (MySQL 8.0)</h4>
              <p className="text-sm text-muted-foreground">Container Port: 3306</p>
            </div>
          </div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={30} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/devops-tools")}
        onNext={() => navigate("/slides/github-actions")}
      />
    </SlideContainer>
  );
};
