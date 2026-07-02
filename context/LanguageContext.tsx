import React, { createContext, useContext, useState } from 'react';

// Define all translatable strings
export const translations = {
  // Onboarding
  welcomeTitle: {
    en: 'Welcome to E-Chicken',
    fr: 'Bienvenue chez E-Chicken',
  },
  welcomeSubtitle: {
    en: 'Experience the finest Cameroonian grilled chicken, prepared with authentic spices and traditional recipes.',
    fr: 'Découvrez le meilleur poulet grillé camerounais, préparé avec des épices authentiques et des recettes traditionnelles.',
  },
  premiumTitle: {
    en: 'Premium Quality Grills',
    fr: 'Grillades de Qualité Premium',
  },
  premiumSubtitle: {
    en: 'From Poulet DG to Poulet Braisé, enjoy premium chicken dishes made with fresh ingredients and bold flavors.',
    fr: 'Du Poulet DG au Poulet Braisé, dégustez des plats de poulet premium préparés avec des ingrédients frais et des saveurs audacieuses.',
  },
  customizeTitle: {
    en: 'Customize Your Order',
    fr: 'Personnalisez Votre Commande',
  },
  customizeSubtitle: {
    en: 'Choose your spice level, cooking preference, sides, and extras. Make every meal exactly how you like it.',
    fr: 'Choisissez votre niveau d\'épices, préférence de cuisson, accompagnements et suppléments. Faites de chaque repas exactement ce que vous voulez.',
  },
  deliveryTitle: {
    en: 'Fast Delivery & Easy Pay',
    fr: 'Livraison Rapide & Paiement Facile',
  },
  deliverySubtitle: {
    en: 'Order with Orange Money or MTN MoMo. Get your food delivered hot and fresh right to your doorstep.',
    fr: 'Commandez avec Orange Money ou MTN MoMo. Recevez votre repas chaud et frais directement à votre porte.',
  },

  // Navigation
  home: { en: 'Home', fr: 'Accueil' },
  favourites: { en: 'Favourites', fr: 'Favoris' },
  orders: { en: 'Orders', fr: 'Commandes' },
  history: { en: 'History', fr: 'Historique' },
  settings: { en: 'Settings', fr: 'Paramètres' },

  // Home Screen
  specialOffers: { en: '🔥 Special Offers', fr: '🔥 Offres Spéciales' },
  seeAll: { en: 'See All', fr: 'Voir Tout' },
  ourMenu: { en: '🍽️ Our Menu', fr: '🍽️ Notre Menu' },
  meals: { en: 'Meals', fr: 'Repas' },
  customized: { en: 'Customized', fr: 'Personnalisé' },
  chills: { en: 'Chills', fr: 'Boissons' },
  orderNow: { en: 'Order Now', fr: 'Commander' },
  customize: { en: 'Customize', fr: 'Personnaliser' },
  addToCart: { en: 'Added to Cart', fr: 'Ajouté au Panier' },
  addedToOrders: { en: 'added to orders!', fr: 'ajouté aux commandes!' },
  createYourOwn: { en: 'Create Your Own Chicken', fr: 'Créez Votre Propre Poulet' },
  choosePreferred: { en: 'Choose your preferred chicken and customize it your way', fr: 'Choisissez votre poulet préféré et personnalisez-le à votre façon' },
  selectBase: { en: 'Select Base Chicken', fr: 'Sélectionnez le Poulet de Base' },
  from: { en: 'From', fr: 'À partir de' },
  viewCart: { en: 'View Cart', fr: 'Voir le Panier' },
  proceedToCheckout: { en: 'Proceed to Checkout', fr: 'Passer à la Caisse' },
  total: { en: 'Total:', fr: 'Total :' },
  orderPlaced: { en: 'Order Placed! 🎉', fr: 'Commande Confirmée! 🎉' },
  orderConfirmed: { en: 'confirmed!', fr: 'confirmée!' },
  payment: { en: 'Payment', fr: 'Paiement' },
  selectPayment: { en: 'Select Payment Method', fr: 'Sélectionnez le Mode de Paiement' },
  phoneNumber: { en: 'Phone Number', fr: 'Numéro de Téléphone' },
  pay: { en: 'Pay', fr: 'Payer' },
  secured: { en: 'Secured by', fr: 'Sécurisé par' },
  emptyCart: { en: 'Your cart is empty', fr: 'Votre panier est vide' },
  addItems: { en: 'Add items from the menu', fr: 'Ajoutez des articles du menu' },
  currentOrder: { en: '🛒 Current Order', fr: '🛒 Commande Actuelle' },
  activeOrders: { en: '📋 Active Orders', fr: '📋 Commandes Actives' },
  pastOrders: { en: '📜 Past Orders', fr: '📜 Commandes Passées' },
  contactSupport: { en: 'Contact Support', fr: 'Contacter le Support' },

  // Customization
  customizeYourOrder: { en: 'Customize Your Order', fr: 'Personnalisez Votre Commande' },
  basePrice: { en: 'Base Price:', fr: 'Prix de Base :' },
  spiceLevel: { en: 'Spice Level', fr: 'Niveau d\'Épices' },
  cookingPreference: { en: 'Cooking Preference', fr: 'Préférence de Cuisson' },
  extras: { en: 'Extras', fr: 'Suppléments' },
  sides: { en: 'Sides', fr: 'Accompagnements' },
  specialInstructions: { en: 'Special Instructions', fr: 'Instructions Spéciales' },
  anySpecialRequests: { en: 'Any special requests?', fr: 'Des demandes spéciales?' },
  totalPrice: { en: 'Total Price:', fr: 'Prix Total :' },
  each: { en: 'each', fr: 'chacun' },

  // Payment Methods
  orangeMoney: { en: 'Orange Money', fr: 'Orange Money' },
  mtnMoMo: { en: 'MTN Mobile Money', fr: 'MTN Mobile Money' },
  payWithOrange: { en: 'Pay with Orange Money', fr: 'Payer avec Orange Money' },
  payWithMtn: { en: 'Pay with MTN MoMo', fr: 'Payer avec MTN MoMo' },
  mobileMoneyPayment: { en: 'Mobile Money Payment', fr: 'Paiement Mobile Money' },

  // Settings
  accountDetails: { en: 'Account Details', fr: 'Détails du Compte' },
  paymentMethods: { en: 'Payment Methods', fr: 'Méthodes de Paiement' },
  savedAddresses: { en: 'Saved Addresses', fr: 'Adresses Enregistrées' },
  notifications: { en: 'Notifications', fr: 'Notifications' },
  language: { en: 'Language', fr: 'Langue' },
  darkMode: { en: 'Dark Mode', fr: 'Mode Sombre' },
  helpSupport: { en: 'Help & Support', fr: 'Aide & Support' },
  termsPolicies: { en: 'Terms & Policies', fr: 'Conditions & Politiques' },
  logOut: { en: 'Log Out', fr: 'Se Déconnecter' },
  logOutMessage: { en: 'Are you sure you want to log out?', fr: 'Êtes-vous sûr de vouloir vous déconnecter?' },
  cancel: { en: 'Cancel', fr: 'Annuler' },
  openNow: { en: 'Open Now', fr: 'Ouvert' },
  echickenChills: { en: 'E-Chicken & Chills', fr: 'E-Chicken & Chills' },
  supportEmail: { en: 'support@echicken.cm', fr: 'support@echicken.cm' },

  // Profile
  memberSince: { en: 'Member Since', fr: 'Membre Depuis' },
  totalOrders: { en: 'Total Orders', fr: 'Total Commandes' },
  accountStatus: { en: 'Account Status', fr: 'Statut du Compte' },
  active: { en: 'Active', fr: 'Actif' },
  edit: { en: 'Edit', fr: 'Modifier' },
  save: { en: 'Save', fr: 'Enregistrer' },
  fullName: { en: 'FULL NAME', fr: 'NOM COMPLET' },
  emailAddress: { en: 'EMAIL ADDRESS', fr: 'ADRESSE EMAIL' },
  optional: { en: 'OPTIONAL', fr: 'OPTIONNEL' },
  region: { en: 'REGION', fr: 'RÉGION' },
  townCity: { en: 'TOWN/CITY', fr: 'VILLE' },
  quarterDistrict: { en: 'QUARTER/DISTRICT', fr: 'QUARTIER' },
  password: { en: 'PASSWORD', fr: 'MOT DE PASSE' },
  selectRegion: { en: 'Select your region', fr: 'Sélectionnez votre région' },

  // Sign In
  signIn: { en: 'SIGN IN', fr: 'CONNEXION' },
  signInTo: { en: 'To E-Chicken and Chills', fr: 'À E-Chicken and Chills' },
  tasteItFeelIt: { en: 'Taste it, Feel it.', fr: 'Goûtez-le, Sentez-le.' },
  welcomeBack: { en: 'Welcome Back!', fr: 'Bon Retour!' },
  signInToOrder: { en: 'Sign in to order your favorites', fr: 'Connectez-vous pour commander vos favoris' },
  enterEmail: { en: 'Enter your email address', fr: 'Entrez votre adresse email' },
  enterPassword: { en: 'Enter your password', fr: 'Entrez votre mot de passe' },
  forgotPassword: { en: 'Forgot password?', fr: 'Mot de passe oublié?' },
  byContinuing: { en: 'By continuing, you agree to our', fr: 'En continuant, vous acceptez nos' },
  termsOfService: { en: 'Terms of Service', fr: 'Conditions d\'Utilisation' },
  and: { en: 'and', fr: 'et' },
  privacyPolicy: { en: 'Privacy Policy', fr: 'Politique de Confidentialité' },
  orContinue: { en: 'OR CONTINUE WITH', fr: 'OU CONTINUER AVEC' },
  newTo: { en: 'New to E-Chicken & Chills?', fr: 'Nouveau chez E-Chicken & Chills?' },
  createAccount: { en: 'Create Account', fr: 'Créer un Compte' },
  logIn: { en: 'Log in', fr: 'Connectez-vous' },

  // Sign Up
  signUp: { en: 'SIGN UP', fr: 'INSCRIPTION' },
  join: { en: 'Join E-Chicken and Chills', fr: 'Rejoignez E-Chicken and Chills' },
  getStarted: { en: 'Get Started!', fr: 'Commencez!' },
  createAccountToOrder: { en: 'Create your account to order', fr: 'Créez votre compte pour commander' },
  enterFullName: { en: 'Enter your full name', fr: 'Entrez votre nom complet' },
  enterPhone: { en: 'Enter your phone number', fr: 'Entrez votre numéro de téléphone' },
  enterEmailOptional: { en: 'Enter your email address', fr: 'Entrez votre adresse email' },
  enterTown: { en: 'Enter your town or city', fr: 'Entrez votre ville' },
  enterQuarter: { en: 'Enter your quarter or district', fr: 'Entrez votre quartier' },
  createPassword: { en: 'Create a password', fr: 'Créez un mot de passe' },
  iAgree: { en: 'I agree to the', fr: 'J\'accepte les' },
  verify: { en: 'VERIFY', fr: 'VÉRIFIER' },
  enterOTP: { en: 'Enter OTP Code', fr: 'Entrez le Code OTP' },
  verificationCode: { en: 'Verification Code', fr: 'Code de Vérification' },
  sentCode: { en: "We've sent a 6-digit code to your phone number", fr: 'Nous avons envoyé un code à 6 chiffres à votre numéro de téléphone' },
  verifyContinue: { en: 'VERIFY & CONTINUE', fr: 'VÉRIFIER & CONTINUER' },
  didntReceive: { en: "Didn't receive the code?", fr: 'Vous n\'avez pas reçu le code?' },
  resend: { en: 'Resend', fr: 'Renvoyer' },
  backToSignUp: { en: 'Back to Sign Up', fr: 'Retour à l\'Inscription' },
  success: { en: 'Success', fr: 'Succès' },
  accountCreated: { en: 'Your account has been created successfully!', fr: 'Votre compte a été créé avec succès!' },
  alreadyHaveAccount: { en: 'Already have an account?', fr: 'Vous avez déjà un compte?' },
  otpSent: { en: 'OTP Sent', fr: 'OTP Envoyé' },
  newCodeSent: { en: 'A new verification code has been sent to your phone.', fr: 'Un nouveau code de vérification a été envoyé à votre téléphone.' },

  // Help & Support
  callUs: { en: 'Call Us', fr: 'Appelez-Nous' },
  emailUs: { en: 'Email Us', fr: 'Envoyez-Nous un Email' },
  liveChat: { en: 'Live Chat', fr: 'Chat en Direct' },
  chatRealTime: { en: 'Chat with us in real-time', fr: 'Discutez avec nous en temps réel' },
  faq: { en: 'Frequently Asked Questions', fr: 'Questions Fréquemment Posées' },
  questions: { en: 'Questions?', fr: 'Des Questions?' },
  contactPolicy: { en: 'If you have any questions about our policies, please contact us at:', fr: 'Si vous avez des questions sur nos politiques, veuillez nous contacter à:' },

  // General
  next: { en: 'Next', fr: 'Suivant' },
  previous: { en: 'Previous', fr: 'Précédent' },
  skip: { en: 'Skip', fr: 'Passer' },
  done: { en: 'Done', fr: 'Terminé' },
  remove: { en: 'Remove', fr: 'Retirer' },
  delete: { en: 'Delete', fr: 'Supprimer' },
  clear: { en: 'Clear', fr: 'Effacer' },
  required: { en: 'Required', fr: 'Requis' },
  invalid: { en: 'Invalid', fr: 'Invalide' },
  error: { en: 'Error', fr: 'Erreur' },
  ok: { en: 'OK', fr: 'OK' },
  confirm: { en: 'Confirm', fr: 'Confirmer' },
  yes: { en: 'Yes', fr: 'Oui' },
  no: { en: 'No', fr: 'Non' },
  loading: { en: 'Loading...', fr: 'Chargement...' },
  noOrders: { en: 'No Orders Yet', fr: 'Aucune Commande' },
  orderHistoryAppear: { en: 'Your order history will appear here once you place your first order', fr: 'Votre historique de commandes apparaîtra ici une fois que vous aurez passé votre première commande' },
  noFavorites: { en: 'No Favorites Yet', fr: 'Aucun Favoris' },
  tapHeart: { en: 'Tap the heart icon on any item to save it here', fr: 'Appuyez sur l\'icône cœur sur n\'importe quel article pour l\'enregistrer ici' },
  noPaymentMethods: { en: 'No Payment Methods', fr: 'Aucune Méthode de Paiement' },
  addPaymentStarted: { en: 'Add a payment method to get started', fr: 'Ajoutez une méthode de paiement pour commencer' },
  noSavedAddresses: { en: 'No Saved Addresses', fr: 'Aucune Adresse Enregistrée' },
  addAddressFaster: { en: 'Add an address for faster checkout', fr: 'Ajoutez une adresse pour un paiement plus rapide' },
  itemsSaved: { en: 'items saved', fr: 'articles enregistrés' },
  clearAll: { en: 'Clear All Favorites', fr: 'Effacer Tous les Favoris' },
  setAsDefault: { en: 'Set as Default', fr: 'Définir par Défaut' },
  default: { en: 'Default', fr: 'Par Défaut' },
  addPaymentMethod: { en: 'Add Payment Method', fr: 'Ajouter une Méthode de Paiement' },
  addNewAddress: { en: 'Add New Address', fr: 'Ajouter une Nouvelle Adresse' },
  saveAddress: { en: 'Save Address', fr: 'Enregistrer l\'Adresse' },
  selectLanguage: { en: 'Select Language', fr: 'Sélectionner la Langue' },
  languageChanged: { en: 'Language Changed', fr: 'Langue Modifiée' },
  languageChangedTo: { en: 'Language has been changed to', fr: 'La langue a été changée en' },
  // Order Flow
selectOrderType: { en: 'Select Order Type', fr: 'Sélectionnez le Type de Commande' },
delivery: { en: 'Delivery', fr: 'Livraison' },
pickup: { en: 'Pickup', fr: 'À Emporter' },
deliveryDesc: { en: 'Get your order delivered to your location', fr: 'Recevez votre commande à votre emplacement' },
pickupDesc: { en: 'Pick up your order at our restaurant', fr: 'Récupérez votre commande au restaurant' },
deliveryAddress: { en: 'Delivery Address', fr: 'Adresse de Livraison' },
recipientName: { en: 'RECIPIENT NAME', fr: 'NOM DU DESTINATAIRE' },
enterRecipientName: { en: 'Enter recipient name', fr: 'Entrez le nom du destinataire' },
enterFullAddress: { en: 'Please enter complete address details', fr: 'Veuillez entrer les détails complets de l\'adresse' },
enterRegion: { en: 'Enter your region', fr: 'Entrez votre région' },
additionalInfo: { en: 'ADDITIONAL INFORMATION', fr: 'INFORMATIONS SUPPLÉMENTAIRES' },
enterAdditionalInfo: { en: 'Landmark, color of gate, etc.', fr: 'Point de repère, couleur du portail, etc.' },
deliveryFeeInfo: { en: 'Delivery fee is calculated based on distance from our restaurant. Base fee: 1,000 FCFA + 500 FCFA per km.', fr: 'Les frais de livraison sont calculés en fonction de la distance. Tarif de base: 1 000 FCFA + 500 FCFA par km.' },
calculateDeliveryFee: { en: 'Calculate Delivery Fee', fr: 'Calculer les Frais de Livraison' },
orderSummary: { en: 'Order Summary', fr: 'Résumé de la Commande' },
orderType: { en: 'Order Type', fr: 'Type de Commande' },
deliveryTo: { en: 'Deliver to', fr: 'Livrer à' },
items: { en: 'Items', fr: 'Articles' },
deliveryFee: { en: 'Delivery Fee', fr: 'Frais de Livraison' },
orderConfirmedByRestaurant: { en: 'Order confirmed by restaurant', fr: 'Commande confirmée par le restaurant' },
waitingForRestaurant: { en: 'Waiting for restaurant confirmation...', fr: 'En attente de confirmation du restaurant...' },
restaurantWillConfirm: { en: 'The restaurant will confirm your order shortly', fr: 'Le restaurant confirmera votre commande sous peu' },
yourCart: { en: 'Your Cart', fr: 'Votre Panier' },
order: { en: 'Order', fr: 'Commande' },
sentToRestaurant: { en: 'has been sent to the restaurant for confirmation.', fr: 'a été envoyé au restaurant pour confirmation.' },
enterValidPhone: { en: 'Enter a valid phone number', fr: 'Entrez un numéro de téléphone valide' },
choosePayment: { en: 'Please choose a payment method', fr: 'Veuillez choisir une méthode de paiement' },
// Delivery & Distance
distanceCalculated: { en: 'Distance Calculated', fr: 'Distance Calculée' },
distance: { en: 'Distance', fr: 'Distance' },
estimatedTime: { en: 'Estimated Time', fr: 'Temps Estimé' },
defaultFeeApplied: { en: 'Default Fee Applied', fr: 'Frais par Défaut Appliqués' },
couldNotCalculate: { en: 'Could not calculate distance. Default fee applied.', fr: 'Impossible de calculer la distance. Frais par défaut appliqués.' },
defaultFee: { en: 'Default Fee', fr: 'Frais par Défaut' },
deliveryFeeStructure: { en: 'Delivery Fee Structure', fr: 'Structure des Frais de Livraison' },
deliveryFrom: { en: 'Delivery from', fr: 'Livraison depuis' },
};


// Define the context type
type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key: string): string => {
    const translation = translations[key as keyof typeof translations];
    if (!translation) return key;
    return translation[language as keyof typeof translation] || translation['en'] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};