import { ArrowDown, CheckCircle } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Création du compte candidat',
    style: 'bg-sky-50 border-sky-200',
  },
  {
    id: 2,
    title: 'Dépôt du dossier (Bac numérisé, relevés, pièces)',
    style: 'bg-sky-50 border-sky-200',
  },
  {
    id: 3,
    title: 'Choix des établissements et filières',
    style: 'bg-sky-50 border-sky-200',
  },
  {
    id: 4,
    title: 'Paiement en ligne (frais concours/inscription)',
    style: 'bg-sky-50 border-sky-200',
  },
  {
    id: 5,
    title: 'Transmission automatique aux établissements',
    style: 'bg-gray-200',
    pill: true,
  },
  {
    id: 6,
    title: "Évaluation :\n- Étude de dossier\n- Concours en ligne ou présentiel",
    style: 'bg-orange-100 border-orange-200',
    multiline: true,
  },
  {
    id: 7,
    title: 'Résultats publiés sur Odysséa',
    style: 'bg-green-50 border-green-200',
  },
  {
    id: 8,
    title: 'Inscription finale (validée en ligne)',
    style: 'bg-green-50 border-green-200',
  },
];

const connector = (
  <div className="flex justify-center py-2" aria-hidden>
    <ArrowDown className="w-5 h-5 text-green-600" />
  </div>
);

const ProcessSteps = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Étapes du système d'information
          </h2>
          <p className="mt-3 text-red-600">
            Du compte candidat à l'inscription finale
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {steps.map((step, idx) => (
            <div key={step.id} className="relative">
              <div
                className={[
                  'w-full border rounded-lg p-4 sm:p-5 shadow-sm',
                  step.style,
                  step.pill ? 'rounded-full text-center' : '',
                ].join(' ')}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-semibold">
                      {step.id}
                    </div>
                  </div>
                  <div className="text-left w-full">
                    {step.multiline ? (
                      <pre className="whitespace-pre-wrap font-sans text-gray-900 text-sm sm:text-base leading-relaxed">{step.title}</pre>
                    ) : (
                      <p className="text-gray-900 text-sm sm:text-base font-medium">{step.title}</p>
                    )}
                  </div>
                  {step.id === 8 && (
                    <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />
                  )}
                </div>
              </div>
              {idx < steps.length - 1 && connector}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
