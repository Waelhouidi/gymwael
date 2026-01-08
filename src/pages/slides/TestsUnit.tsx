import { motion } from "framer-motion";
import { TestTube2 } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { CodeBlock } from "@/components/presentation/CodeBlock";
import { useNavigate } from "react-router-dom";

const testCode = `[Test]
public async Task CreateTransfertAsync_Success_CreatesLedgerAndNotification()
{
    // Arrange
    var dto = new JNBFitness.Application.DTOs.Paiement.CreateTransfertDto { EmetteurCarteId = 3, RecepteurCarteId = 4, MontantEuro = 1m, Devise = "TND", Motif = "Payment" };
    _carteRepo.GetByIdAsync(3).Returns(Task.FromResult(new JNBFitness.Domain.Entities.Carte { Id = 3, UtilisateurId = 30, Numero = "EM-3", Libelle = "E", Devise = "TND" }));
    _carteRepo.GetByIdAsync(4).Returns(Task.FromResult(new JNBFitness.Domain.Entities.Carte { Id = 4, UtilisateurId = 40, Numero = "RC-4", Libelle = "R", Devise = "TND" }));
    _transfertRepo.AddAsync(Arg.Any<JNBFitness.Domain.Entities.Transfert>()).Returns(ci => { var t = (JNBFitness.Domain.Entities.Transfert)ci[0]; t.Id = 77; return t; });

    // Act
    var res = await _service.CreateTransfertAsync(dto);

    // Assert: écritures et notification créées
    await _ledgerRepo.Received(1).AddAsync(Arg.Is<JNBFitness.Domain.Entities.EcritureLedger>(e => e.TransfertId == 77 && e.Sens == JNBFitness.Domain.Enums.SensEcriture.DEBIT));
    await _ledgerRepo.Received(1).AddAsync(Arg.Is<JNBFitness.Domain.Entities.EcritureLedger>(e => e.TransfertId == 77 && e.Sens == JNBFitness.Domain.Enums.SensEcriture.CREDIT));
    await _notif.Received(1).CreateNotificationAsync(Arg.Any<JNBFitness.Application.DTOs.Notification.CreateNotificationDto>());
}`;

export const TestsUnit = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Tests Unitaires & Intégration" 
        subtitle="NUnit + NSubstitute - Couverture Complète"
        icon={TestTube2}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeBlock
            code={testCode}
            language="csharp"
            title="Exemple Test Unitaire - Transfer Service"
          />

          <div className="mt-6 p-4 rounded-lg border border-accent/30 bg-accent/5">
  <h4 className="font-bold text-accent mb-3">Scénarios Testés :</h4>
  <ul className="space-y-2 text-sm text-muted-foreground">

    {/* Tests d'intégration */}
    <li className="font-semibold text-accent mt-2">Tests d’intégration</li>

    <li className="flex items-start gap-2">
      <span className="text-accent">✓</span>
      <span>Authentification : inscription OK, login incorrect → 401</span>
    </li>

    <li className="flex items-start gap-2">
      <span className="text-accent">✓</span>
      <span>Produits : création valide OK, erreurs prix/nom → 400</span>
    </li>

    <li className="flex items-start gap-2">
      <span className="text-accent">✓</span>
      <span>Articles : création brouillon OK, publication OK</span>
    </li>

    <li className="flex items-start gap-2">
      <span className="text-accent">✓</span>
      <span>Transferts : transfert valide OK, montant zéro → 400</span>
    </li>

    {/* Tests unitaires */}
    <li className="font-semibold text-accent mt-3">Tests unitaires</li>

    <li className="flex items-start gap-2">
      <span className="text-accent">✓</span>
      <span>Abonnements : type introuvable → erreur ; règles appliquées selon type</span>
    </li>

    <li className="flex items-start gap-2">
      <span className="text-accent">✓</span>
      <span>Réservations : sans abonnement ou déjà réservé → erreur</span>
    </li>

    <li className="flex items-start gap-2">
      <span className="text-accent">✓</span>
      <span>Transferts : récepteur absent ou montant invalide → erreur ; transfert valide → écritures + notification</span>
    </li>

  </ul>
</div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-xl border border-primary/30 bg-card">
            <h3 className="text-lg font-bold text-gradient mb-4">Outils de Test</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <div className="font-semibold text-primary mb-2">NUnit Framework</div>
                <p className="text-sm text-muted-foreground">
                  Framework de test unitaire pour .NET avec assertions puissantes
                </p>
              </div>
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                <div className="font-semibold text-accent mb-2">NSubstitute</div>
                <p className="text-sm text-muted-foreground">
                  Library de mocking pour isoler les dépendances
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">100+</div>
              <div className="text-sm text-muted-foreground">Tests Unitaires</div>
            </div>
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">85%</div>
              <div className="text-sm text-muted-foreground">Couverture</div>
            </div>
          </div>

          <div className="p-4 rounded-lg border border-border/50 bg-card/50">
            <div className="text-sm text-muted-foreground mb-2">Résultat des Tests</div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.5, delay: 0.6 }}
                  className="h-full bg-gradient-to-r from-accent to-primary"
                />
              </div>
              <span className="text-accent font-bold">✓ All Pass</span>
            </div>
          </div>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={26} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/test-strategy")}
        onNext={() => navigate("/slides/tests-results")}
      />
    </SlideContainer>
  );
};
