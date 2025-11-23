'use client'

import { useState } from 'react'

export default function Home() {
  const [surfaceTotal, setSurfaceTotal] = useState(200)
  const [nbT3, setNbT3] = useState(2)
  const [nbT2, setNbT2] = useState(3)
  const [hasCommercial, setHasCommercial] = useState(true)
  const [showResults, setShowResults] = useState(false)

  const calculateProject = () => {
    setShowResults(true)
  }

  const professionals = [
    {
      name: 'Architecte',
      description: 'Conception des plans, permis de construire, suivi du chantier',
      estimatedCost: '8-12% du coût total des travaux',
      required: true
    },
    {
      name: 'Bureau d\'études structure',
      description: 'Calculs de structure, dimensionnement des éléments porteurs',
      estimatedCost: '3 000 - 6 000 €',
      required: true
    },
    {
      name: 'Maître d\'œuvre ou Conducteur de travaux',
      description: 'Coordination des entreprises, suivi du planning',
      estimatedCost: '4-8% du coût des travaux',
      required: true
    },
    {
      name: 'Géomètre',
      description: 'Bornage, relevé topographique, implantation',
      estimatedCost: '1 500 - 3 000 €',
      required: true
    },
    {
      name: 'Diagnostiqueur immobilier',
      description: 'Diagnostic amiante, plomb, termites (si bâtiment existant)',
      estimatedCost: '500 - 1 500 €',
      required: false
    },
    {
      name: 'Entreprise de démolition/désamiantage',
      description: 'Démolition des cloisons existantes, désamiantage si nécessaire',
      estimatedCost: '5 000 - 15 000 €',
      required: true
    },
    {
      name: 'Maçon',
      description: 'Création des cloisons, ouvertures, dalle, gros œuvre',
      estimatedCost: '30 000 - 60 000 €',
      required: true
    },
    {
      name: 'Charpentier',
      description: 'Modification de la charpente si nécessaire',
      estimatedCost: '10 000 - 25 000 €',
      required: false
    },
    {
      name: 'Couvreur',
      description: 'Travaux de toiture, étanchéité',
      estimatedCost: '8 000 - 20 000 €',
      required: false
    },
    {
      name: 'Électricien',
      description: 'Installation électrique complète (normes RT 2012/RE2020)',
      estimatedCost: '15 000 - 30 000 €',
      required: true
    },
    {
      name: 'Plombier/Chauffagiste',
      description: 'Plomberie, sanitaires, chauffage, VMC',
      estimatedCost: '20 000 - 40 000 €',
      required: true
    },
    {
      name: 'Menuisier',
      description: 'Portes intérieures et extérieures, fenêtres',
      estimatedCost: '12 000 - 25 000 €',
      required: true
    },
    {
      name: 'Plaquiste/Plâtrier',
      description: 'Doublage des murs, plafonds, isolation intérieure',
      estimatedCost: '15 000 - 30 000 €',
      required: true
    },
    {
      name: 'Peintre',
      description: 'Peinture des murs, plafonds, boiseries',
      estimatedCost: '8 000 - 15 000 €',
      required: true
    },
    {
      name: 'Carreleur',
      description: 'Carrelage salles de bains, cuisines, local commercial',
      estimatedCost: '10 000 - 20 000 €',
      required: true
    },
    {
      name: 'Parqueteur/Solier',
      description: 'Pose de parquet ou revêtement de sol souple',
      estimatedCost: '8 000 - 15 000 €',
      required: true
    },
    {
      name: 'Façadier',
      description: 'Ravalement de façade, isolation extérieure',
      estimatedCost: '10 000 - 25 000 €',
      required: false
    }
  ]

  const materials = [
    {
      category: 'Gros œuvre',
      items: [
        'Parpaings ou briques pour cloisons (≈ 150 m² de cloisons)',
        'Ciment, sable, graviers (≈ 30-40 tonnes)',
        'Linteaux béton (10-15 pièces)',
        'Poutrelles et hourdis si création de plancher',
        'Fers à béton (≈ 2-3 tonnes)',
        'Étanchéité et isolation de dalle'
      ]
    },
    {
      category: 'Isolation et cloisons',
      items: [
        'Plaques de plâtre BA13 (≈ 400-500 m²)',
        'Rails et montants métalliques (≈ 300-400 ml)',
        'Laine de verre ou laine de roche (≈ 200-300 m²)',
        'Bandes et enduits de joints (50-80 kg)',
        'Vis, chevilles, accessoires de fixation'
      ]
    },
    {
      category: 'Menuiseries',
      items: [
        'Portes d\'entrée (6 portes blindées pour les logements)',
        'Portes intérieures (≈ 30-35 portes)',
        'Fenêtres double vitrage (≈ 15-20 fenêtres selon configuration)',
        'Porte de local commercial (vitrine ou rideau métallique)',
        'Huisseries et chambranles'
      ]
    },
    {
      category: 'Électricité',
      items: [
        'Tableaux électriques (6 tableaux : 5 logements + 1 commerce)',
        'Câbles et gaines électriques (≈ 1500-2000 ml)',
        'Prises et interrupteurs (≈ 150-200 pièces)',
        'Luminaires (≈ 50-70 points lumineux)',
        'Interphones et contrôle d\'accès',
        'Disjoncteurs et dispositifs de protection'
      ]
    },
    {
      category: 'Plomberie et sanitaires',
      items: [
        'Tubes PER ou multicouche (≈ 500-700 ml)',
        'Tubes PVC évacuation (≈ 300-400 ml)',
        'Chauffe-eau (5 ballons de 150-200L + système pour commerce)',
        'Lavabos (5-6 pièces)',
        'WC (5-6 pièces)',
        'Baignoires ou douches (5 pièces)',
        'Éviers cuisine (5 pièces)',
        'Robinetterie complète',
        'VMC double flux ou simple flux'
      ]
    },
    {
      category: 'Chauffage',
      items: [
        'Radiateurs électriques ou eau chaude (≈ 20-25 radiateurs)',
        'Chaudière gaz ou pompe à chaleur (selon choix énergétique)',
        'Thermostat et programmation',
        'Tuyauterie chauffage si système centralisé'
      ]
    },
    {
      category: 'Revêtements sols',
      items: [
        'Carrelage (≈ 80-100 m² pour SDB, cuisines, commerce)',
        'Parquet ou stratifié (≈ 100-120 m² pour pièces de vie)',
        'Ragréage autolissant (≈ 200 m²)',
        'Plinthes (≈ 200-250 ml)'
      ]
    },
    {
      category: 'Revêtements muraux',
      items: [
        'Peinture (≈ 600-800 m² de surface à peindre)',
        'Enduit de lissage (≈ 150-200 kg)',
        'Faïence pour salles de bains (≈ 60-80 m²)',
        'Papier peint (optionnel)'
      ]
    },
    {
      category: 'Cuisine',
      items: [
        'Meubles de cuisine (5 cuisines équipées)',
        'Plans de travail',
        'Crédences',
        'Électroménager de base (hottes, plaques)'
      ]
    },
    {
      category: 'Quincaillerie',
      items: [
        'Serrures et cylindres (≈ 35-40 pièces)',
        'Poignées de portes (≈ 35-40 pièces)',
        'Ferme-portes (pour parties communes)',
        'Boîtes aux lettres (5 pièces)'
      ]
    },
    {
      category: 'Sécurité incendie',
      items: [
        'Détecteurs de fumée (≈ 10-15 pièces)',
        'Extincteurs',
        'Éclairages de sécurité (parties communes)',
        'Portes coupe-feu (si nécessaire selon réglementation)'
      ]
    }
  ]

  const administrativeSteps = [
    'Déclaration préalable de travaux ou Permis de construire (selon ampleur)',
    'Autorisation de la copropriété (si applicable)',
    'Déclaration d\'ouverture de chantier',
    'Attestation RT 2012 ou RE 2020',
    'Conformité accessibilité PMR pour le local commercial',
    'Déclaration DAACT (fin de travaux)',
    'Certificats de conformité Consuel (électricité)',
    'Attestations d\'assurance décennale des entreprises'
  ]

  const estimatedBudget = {
    min: 120000,
    max: 250000
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '40px',
          color: 'white',
          textAlign: 'center'
        }}>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '36px' }}>🏗️ Calculateur de Projet de Construction</h1>
          <p style={{ margin: 0, fontSize: '18px', opacity: 0.9 }}>
            Estimez les professionnels et matériaux pour votre projet
          </p>
        </div>

        {/* Input Form */}
        <div style={{ padding: '40px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                Surface totale (m²)
              </label>
              <input
                type="number"
                value={surfaceTotal}
                onChange={(e) => setSurfaceTotal(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                Nombre de T3
              </label>
              <input
                type="number"
                value={nbT3}
                onChange={(e) => setNbT3(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                Nombre de T2
              </label>
              <input
                type="number"
                value={nbT2}
                onChange={(e) => setNbT2(Number(e.target.value))}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                Local commercial
              </label>
              <select
                value={hasCommercial}
                onChange={(e) => setHasCommercial(e.target.value === 'true')}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  boxSizing: 'border-box'
                }}
              >
                <option value="true">Oui</option>
                <option value="false">Non</option>
              </select>
            </div>
          </div>

          <button
            onClick={calculateProject}
            style={{
              width: '100%',
              padding: '16px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            Calculer mon projet
          </button>
        </div>

        {/* Results */}
        {showResults && (
          <div style={{ padding: '0 40px 40px 40px' }}>
            {/* Budget Estimate */}
            <div style={{
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              padding: '30px',
              borderRadius: '12px',
              marginBottom: '30px',
              color: 'white'
            }}>
              <h2 style={{ margin: '0 0 15px 0', fontSize: '24px' }}>💰 Budget Estimé</h2>
              <p style={{ fontSize: '32px', margin: '0', fontWeight: 'bold' }}>
                {estimatedBudget.min.toLocaleString('fr-FR')} € - {estimatedBudget.max.toLocaleString('fr-FR')} €
              </p>
              <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>
                Hors taxes et imprévus (prévoir +10-15%)
              </p>
            </div>

            {/* Professionals */}
            <div style={{ marginBottom: '30px' }}>
              <h2 style={{
                fontSize: '28px',
                marginBottom: '20px',
                color: '#333',
                borderBottom: '3px solid #667eea',
                paddingBottom: '10px'
              }}>
                👷 Professionnels à Engager
              </h2>
              <div style={{ display: 'grid', gap: '15px' }}>
                {professionals.map((pro, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '20px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      background: pro.required ? '#f0f7ff' : '#f9f9f9',
                      borderLeft: pro.required ? '5px solid #667eea' : '5px solid #ccc'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
                      <h3 style={{ margin: 0, color: '#333', fontSize: '20px' }}>{pro.name}</h3>
                      {pro.required && (
                        <span style={{
                          background: '#667eea',
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }}>
                          OBLIGATOIRE
                        </span>
                      )}
                    </div>
                    <p style={{ margin: '8px 0', color: '#666' }}>{pro.description}</p>
                    <p style={{ margin: 0, fontWeight: 'bold', color: '#667eea' }}>
                      💶 Coût estimé: {pro.estimatedCost}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div style={{ marginBottom: '30px' }}>
              <h2 style={{
                fontSize: '28px',
                marginBottom: '20px',
                color: '#333',
                borderBottom: '3px solid #764ba2',
                paddingBottom: '10px'
              }}>
                🧱 Matériaux Nécessaires
              </h2>
              <div style={{ display: 'grid', gap: '20px' }}>
                {materials.map((category, index) => (
                  <div
                    key={index}
                    style={{
                      padding: '25px',
                      border: '2px solid #e0e0e0',
                      borderRadius: '12px',
                      background: '#fff',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
                    }}
                  >
                    <h3 style={{
                      margin: '0 0 15px 0',
                      color: '#764ba2',
                      fontSize: '22px',
                      fontWeight: 'bold'
                    }}>
                      {category.category}
                    </h3>
                    <ul style={{
                      margin: 0,
                      paddingLeft: '20px',
                      color: '#555',
                      lineHeight: '1.8'
                    }}>
                      {category.items.map((item, idx) => (
                        <li key={idx} style={{ marginBottom: '8px' }}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Administrative Steps */}
            <div style={{ marginBottom: '30px' }}>
              <h2 style={{
                fontSize: '28px',
                marginBottom: '20px',
                color: '#333',
                borderBottom: '3px solid #f5576c',
                paddingBottom: '10px'
              }}>
                📋 Démarches Administratives
              </h2>
              <div style={{
                padding: '25px',
                border: '2px solid #e0e0e0',
                borderRadius: '12px',
                background: '#fffbf0'
              }}>
                <ul style={{
                  margin: 0,
                  paddingLeft: '20px',
                  color: '#555',
                  lineHeight: '1.8'
                }}>
                  {administrativeSteps.map((step, idx) => (
                    <li key={idx} style={{ marginBottom: '12px', fontSize: '16px' }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Important Notes */}
            <div style={{
              padding: '25px',
              background: '#fff3cd',
              border: '2px solid #ffc107',
              borderRadius: '12px',
              marginTop: '30px'
            }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#856404', fontSize: '20px' }}>
                ⚠️ Points Importants
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#856404', lineHeight: '1.8' }}>
                <li>Durée estimée des travaux: 6-12 mois</li>
                <li>Prévoir un budget de 10-15% supplémentaire pour les imprévus</li>
                <li>Vérifier les normes d&apos;accessibilité PMR pour le local commercial</li>
                <li>Respecter la réglementation thermique en vigueur (RE2020)</li>
                <li>Souscrire une assurance dommages-ouvrage avant le début des travaux</li>
                <li>Prévoir un échéancier de paiement avec les entreprises</li>
                <li>Obtenir toutes les autorisations AVANT le démarrage des travaux</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', padding: '20px', color: 'white' }}>
        <p style={{ margin: 0, opacity: 0.8 }}>
          Les estimations sont indicatives et peuvent varier selon la région et la complexité du projet
        </p>
      </div>
    </div>
  )
}
