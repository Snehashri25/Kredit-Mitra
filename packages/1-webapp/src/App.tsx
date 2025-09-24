import React, { useState, useCallback } from 'react';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import Processing from './components/Processing';
import ScoreResult from './components/ScoreResult';
import CommunityValidation from './components/CommunityValidation';
import RepaymentDashboard from './components/RepaymentDashboard';
import VerificationErrorModal from './components/VerificationErrorModal';
import { AppStep, UserData, ScoreData, LoanOption, SelectedLoan, StructuredData, GeospatialAnalysis, FinancialWellnessBadge, Language, IntegratedProfile } from './types';
import { analyzeFinancialProfile, generateLoanOptions, startCoachChat, extractStructuredData, getGeospatialAnalysis, analyzePsychometricResponses } from './services/geminiService';
import { decrypt, encryptedBankingData, encryptedGeospatialData, encryptedReferenceData, encryptedTelecomData, encryptedUtilityData } from './services/encryptedMockData';
import { extractBankingFeatures, extractGeospatialFeatures, extractTelecomFeatures, extractUtilityFeatures } from './services/featureExtractors';
import { verifyUserInTestDB } from './services/testingDatabase';


const initialBadges: FinancialWellnessBadge[] = [
    { id: 'onboarding', title: 'Onboarding Complete', description: 'You successfully shared your financial story.', achieved: true },
    { id: 'approval', title: 'First Loan Approved', description: 'You received your first set of loan options.', achieved: false },
    { id: 'first_payment', title: 'First Payment Made', description: 'You have made your first repayment on time.', achieved: false },
    { id: 'halfway', title: 'Halfway There!', description: 'You have repaid 50% of your loan.', achieved: false },
    { id: 'full_repayment', title: 'Loan Repaid!', description: 'Congratulations! You have fully repaid your loan.', achieved: false },
];

const initialProcessingSteps = [
    { text: "Initializing Multi-Agent System...", delay: 1000 },
    { text: "Perceive: Ingesting your financial story...", delay: 1500 },
    { text: "Reason: Feature Engineering Agent extracting key metrics...", delay: 2500 },
    { text: "Reason: Fraud Agent scanning for anomalies...", delay: 2000 },
    { text: "Reason: Scoring Agent analyzing income patterns...", delay: 2500 },
    { text: "Reason: Agents collaborating on your profile...", delay: 1500 },
    { text: "Act: Generating responsible loan options...", delay: 2000 },
    { text: "Learn: Finalizing your explainable report (XAI)...", delay: 1500 },
];

const simulatedProcessingSteps = [
    { text: "✅ Verified Identity via Aadhaar...", delay: 1500 },
    { text: "📡 Accessing Telecom Records...", delay: 2000 },
    { text: "💡 Analyzing Utility Payment History...", delay: 2000 },
    { text: "🏦 Reviewing Banking Transaction Patterns...", delay: 2500 },
    { text: "🤝 Checking Community References...", delay: 1500 },
    { text: "📍 Analyzing Local Economic & Environmental Factors...", delay: 2500 },
    { text: "🧠 Integrating All Data Points...", delay: 1500 },
    { text: "✨ Generating Multi-Dimensional Trust Profile...", delay: 2000 },
];


const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.ONBOARDING);
  const [processingSteps, setProcessingSteps] = useState(initialProcessingSteps);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [scoreData, setScoreData] = useState<ScoreData | null>(null);
  const [loanOptions, setLoanOptions] = useState<LoanOption[]>([]);
  const [selectedLoan, setSelectedLoan] = useState<SelectedLoan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showVerificationErrorModal, setShowVerificationErrorModal] = useState<boolean>(false);
  const [geospatialAnalysis, setGeospatialAnalysis] = useState<GeospatialAnalysis | null>(null);
  const [integratedProfile, setIntegratedProfile] = useState<IntegratedProfile | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  const processWebAppDate = useCallback(async (finalUserData: UserData) => {
    setError(null);
    const isVerified = verifyUserInTestDB(
      finalUserData.name,
      finalUserData.aadhaar,
      finalUserData.phone,
      finalUserData.accountNumber || ''
    );

    if (!isVerified) {
      setShowVerificationErrorModal(true);
      return;
    }

    setCurrentStep(AppStep.PROCESSING);
    setProcessingSteps(initialProcessingSteps);
    setUserData(finalUserData);
    setIntegratedProfile(null);

    try {
      // Step 1: Feature Engineering
      const structuredData: StructuredData = await extractStructuredData(finalUserData);
      const enrichedUserData = { ...finalUserData, structuredData };
      
      // Step 2: Geospatial Analysis (if applicable)
      const geoAnalysis: GeospatialAnalysis | null = await getGeospatialAnalysis(finalUserData.location, finalUserData.profession, finalUserData.pincode);
      setGeospatialAnalysis(geoAnalysis);

      // Step 3: Psychometric Analysis (if applicable)
      let psychometricAnalysis: string | null = null;
      if(finalUserData.psychometricResponses && Object.keys(finalUserData.psychometricResponses).length > 0) {
          psychometricAnalysis = await analyzePsychometricResponses(finalUserData.psychometricResponses);
      }

      // Step 4: Core Analysis with all data
      const analysisResult = await analyzeFinancialProfile(enrichedUserData, null, psychometricAnalysis);
      setScoreData(analysisResult);
      
      // Step 5: Loan Generation
      const loans = await generateLoanOptions(enrichedUserData, analysisResult);
      setLoanOptions(loans);

      setCurrentStep(AppStep.SCORE_RESULT);
    } catch (err) {
      console.error("Error during AI processing:", err);
      setError("An error occurred while analyzing your profile. Our agents are looking into it. Please try again later.");
      setCurrentStep(AppStep.ONBOARDING); // Go back to start on error
    }
  }, []);

  const processUssdData = async (initialData: UserData) => {
    setError(null);
    const isVerified = verifyUserInTestDB(
        initialData.name,
        initialData.aadhaar,
        initialData.phone,
        initialData.accountNumber || ''
    );

    if (!isVerified) {
        setShowVerificationErrorModal(true);
        setCurrentStep(AppStep.ONBOARDING);
        return;
    }
    
    setCurrentStep(AppStep.PROCESSING);
    setProcessingSteps(simulatedProcessingSteps);
    setUserData(initialData);

    // Simulate async data fetching and processing
    setTimeout(async () => {
      try {
        // Use the verified Aadhaar for data lookups
        const userIdForLookup = initialData.aadhaar;
        const userPincode = initialData.pincode;

        const validPincodes = encryptedGeospatialData.map(d => d.pincode);
        // Use the user's pincode if it exists in our mock data, otherwise default to the first one.
        const pincodeForLookup = validPincodes.includes(userPincode) ? userPincode : validPincodes[0];

        // 1. Find and decrypt data from mock sources
        const telecomRecord = encryptedTelecomData.find(d => d.userId === userIdForLookup);
        const utilityRecord = encryptedUtilityData.find(d => d.userId === userIdForLookup);
        const bankingRecord = encryptedBankingData.find(d => d.userId === userIdForLookup);
        const referenceRecord = encryptedReferenceData.find(d => d.userId === userIdForLookup);
        const geospatialRecord = encryptedGeospatialData.find(d => d.pincode === pincodeForLookup);

        if (!telecomRecord || !utilityRecord || !bankingRecord || !geospatialRecord || !referenceRecord) {
            throw new Error(`Could not find complete mock records for the test user (${userIdForLookup}). Please check mock data sources.`);
        }
        
        const decryptedTelecom = decrypt(telecomRecord.encryptedPayload);
        const decryptedUtility = decrypt(utilityRecord.encryptedPayload);
        const decryptedBanking = decrypt(bankingRecord.encryptedPayload);
        const decryptedReference = decrypt(referenceRecord.encryptedPayload);
        const decryptedGeospatial = decrypt(geospatialRecord.encryptedPayload);
        
        // 2. Extract features using "algorithms"
        const telecomFeatures = extractTelecomFeatures(decryptedTelecom);
        const utilityFeatures = extractUtilityFeatures(decryptedUtility);
        const bankingFeatures = extractBankingFeatures(decryptedBanking);
        const geospatialFeatures = extractGeospatialFeatures(decryptedGeospatial);
        
        // 3. Integrate all features into a single profile
        const fullProfile: IntegratedProfile = {
            telecom: telecomFeatures,
            utility: utilityFeatures,
            banking: bankingFeatures,
            geospatial: geospatialFeatures,
            reference: decryptedReference,
        };
        setIntegratedProfile(fullProfile);

        // 4. Psychometric Analysis (if applicable)
        let psychometricAnalysis: string | null = null;
        if(initialData.psychometricResponses && Object.keys(initialData.psychometricResponses).length > 0) {
            psychometricAnalysis = await analyzePsychometricResponses(initialData.psychometricResponses);
        }

        // 5. Core Analysis with integrated profile
        const analysisResult = await analyzeFinancialProfile(initialData, fullProfile, psychometricAnalysis);
        setScoreData(analysisResult);
        
        // 6. Loan Generation
        const loans = await generateLoanOptions(initialData, analysisResult);
        setLoanOptions(loans);

        setCurrentStep(AppStep.SCORE_RESULT);

      } catch (err: any) {
          console.error("Error during simulated data processing:", err);
          setError(err.message || "An error occurred during the simulation. Please try again.");
          setCurrentStep(AppStep.ONBOARDING);
      }
    }, 100); // Small delay to allow UI to update to processing screen
  };
  
  const handleOnboardingComplete = (data: UserData, source: 'webapp' | 'ussd') => {
    if (source === 'ussd' && data.aadhaar) {
        processUssdData(data);
    } else {
        processWebAppDate(data);
    }
  };

  const handleAcceptLoan = (loan: LoanOption) => {
    const badges = initialBadges.map(b => b.id === 'approval' ? { ...b, achieved: true } : b);
    const finalLoan = { ...loan, repaid: 0, badges };
    setSelectedLoan(finalLoan);
    if(userData){
        startCoachChat(userData, finalLoan);
    }
    setCurrentStep(AppStep.COMMUNITY_VALIDATION);
  };
  
  const handleValidationComplete = () => {
      setCurrentStep(AppStep.REPAYMENT_DASHBOARD);
  }

  const handleReset = () => {
    setCurrentStep(AppStep.ONBOARDING);
    setUserData(null);
    setScoreData(null);
    setLoanOptions([]);
    setSelectedLoan(null);
    setError(null);
    setShowVerificationErrorModal(false);
    setGeospatialAnalysis(null);
    setIntegratedProfile(null);
    setProcessingSteps(initialProcessingSteps);
  }
  
  const renderStep = () => {
    switch (currentStep) {
      case AppStep.ONBOARDING:
        return (
            <div>
                {error && <div className="bg-[#E74C3C]/10 border-l-4 border-[#E74C3C] text-[#E74C3C] font-medium p-4 mb-4 rounded-r-lg" role="alert"><p>{error}</p></div>}
                <Onboarding onComplete={handleOnboardingComplete} language={language} setLanguage={setLanguage} />
            </div>
        );
      case AppStep.PROCESSING:
        return <Processing steps={processingSteps}/>;
      case AppStep.SCORE_RESULT:
        if (scoreData && loanOptions.length > 0 && userData) {
          return <ScoreResult userData={userData} scoreData={scoreData} loanOptions={loanOptions} onAcceptLoan={handleAcceptLoan} geoAnalysis={geospatialAnalysis} integratedProfile={integratedProfile} />;
        }
        // Fallback case for loading or error
        return <Processing steps={processingSteps} />;
      case AppStep.COMMUNITY_VALIDATION:
        if (scoreData) {
            return <CommunityValidation verificationStep={scoreData.verificationStep} onComplete={handleValidationComplete} />;
        }
        handleReset();
        return null;
      case AppStep.REPAYMENT_DASHBOARD:
        if (selectedLoan && userData) {
          return <RepaymentDashboard loan={selectedLoan} userData={userData} />;
        }
         // Fallback to start if loan is not set
        handleReset();
        return null;
      default:
        return <Onboarding onComplete={handleOnboardingComplete} language={language} setLanguage={setLanguage} />;
    }
  };

  return (
    <Layout>
      {renderStep()}
      <VerificationErrorModal 
        isOpen={showVerificationErrorModal} 
        onClose={() => setShowVerificationErrorModal(false)} 
      />
    </Layout>
  );
};

export default App;
