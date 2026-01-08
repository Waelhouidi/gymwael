import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { CodeBlock } from "@/components/presentation/CodeBlock";
import { useNavigate } from "react-router-dom";

const playwrightCode = `await page.goto('/login')
await page.fill('#email', clientEmail)
await page.fill('#password', password)
await page.getByRole('button', { name: /se connecter/i }).click()
await expect(page).toHaveURL(/\\/client\\/dashboard/)

await page.getByRole('button', { name: 'Cours Collectifs' }).click()
await expect(page.getByRole('heading', { name: /Séances/i })).toBeVisible()

const coursCard = page.locator('div').filter({ 
  has: page.getByRole('heading', { name: 'Test Cours' }) 
}).first()

await request.post('\${BACKEND}/api/ReservationsCours', {
  headers: authHeaders,
  data: {
    clientId: clientId,
    seanceCoursCollectifId: seanceJson?.id,
    delaiAnnulationHeures: 24,
  }
})
await page.reload()

const [cancelOk] = await Promise.all([
  page.waitForResponse((res) => 
    res.url().includes('/api/ReservationsCours/') && 
    res.request().method() === 'DELETE'
  ),
  coursCard.locator('button:has-text("Annuler")').first().click(),
])
await page.waitForLoadState('networkidle')
await expect(coursCard.locator('button:has-text("Réserver")')
  .first()).toBeVisible()`;

const testScenarios = [
  "Inscription client + obtention du token",
  "Création d’un coach et d’un admin",
  "Gestion du type d’abonnement Cours Collectifs",
  "Souscription d’un abonnement client",
  "Création d’un cours collectif par le coach",
  "Planification d’une séance",
  "Connexion client + accès aux cours collectifs",
  "Réservation puis annulation d’une séance (API + UI)",
  "Connexion coach + création/affichage de disponibilités",
  "Mise à jour d’une disponibilité (UI + API)",
  "Suppression d’une disponibilité",
  "Connexion admin + mise à jour des infos coach (API vérifiée)"
];


export const TestsE2E = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Tests E2E avec Playwright" 
        subtitle="Tests End-to-End - Scénarios Utilisateur Complets"
        icon={Play}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeBlock
            code={playwrightCode}
            language="typescript"
            title="Exemple Test E2E - Client réserve puis annule une séance de cours collectif"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-xl border border-primary/30 bg-card">
            <h3 className="text-lg font-bold text-gradient mb-4">Scénarios Testés</h3>
            <div className="space-y-3">
              {testScenarios.map((scenario, index) => (
                <motion.div
                  key={scenario}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20"
                >
                  <span className="text-accent text-lg mt-0.5">•</span>
                  <span className="text-sm text-foreground">{scenario}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl border border-accent/30 bg-accent/5">
            <h4 className="font-bold text-accent mb-3">Avantages Playwright:</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                <span>Cross-browser testing (Chrome, Firefox, Safari)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                <span>Auto-waiting & retry-ability</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                <span>Screenshots & videos on failure</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                <span>Parallel test execution</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">15+</div>
              <div className="text-sm text-muted-foreground">Tests E2E</div>
            </div>
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">1</div>
              <div className="text-sm text-muted-foreground">Browsers</div>
            </div>
          </div>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={28} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/tests-results")}
        onNext={() => navigate("/slides/tests-e2e-results")}
      />
    </SlideContainer>
  );
};
