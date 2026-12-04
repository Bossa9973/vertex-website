export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface TechBrandItem {
  id: "docker" | "ubuntu" | "nodejs" | "python" | "nginx";
  label: string;
}

export interface TopupOffer {
  id: string;
  priceLabel: string;
  credits: number;
  creditsLabel: string;
  bonusLabel: string;
}

export interface ResourceItem {
  id: string;
  name: string;
  unitLabel: string;
  cost: number;
  costFormatted: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  termsLinkText?: string;
  termsLinkHref?: string;
  answerAfterLink?: string;
}

export interface PolicyTocItem {
  id: string;
  label: string;
}
