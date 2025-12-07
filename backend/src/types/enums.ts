export enum RfpStatus {
  DRAFT = 'DRAFT',
  AWAITING_RESPONSES = 'AWAITING_RESPONSES',
  UNDER_REVIEW = 'UNDER_REVIEW',
  AWARDED = 'AWARDED',
  CLOSED = 'CLOSED',
}

export enum ProposalStatus {
  PENDING = 'PENDING',
  REVIEWED = 'REVIEWED',
  SELECTED = 'SELECTED',
  REJECTED = 'REJECTED',
}

export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  INR = 'INR',
  JPY = 'JPY',
  AUD = 'AUD',
  CAD = 'CAD',
}

// Helper functions
export const getRfpStatusLabel = (status: RfpStatus): string => {
  const labels: Record<RfpStatus, string> = {
    [RfpStatus.DRAFT]: 'Draft',
    [RfpStatus.AWAITING_RESPONSES]: 'Awaiting Responses',
    [RfpStatus.UNDER_REVIEW]: 'Under Review',
    [RfpStatus.AWARDED]: 'Awarded',
    [RfpStatus.CLOSED]: 'Closed',
  };
  return labels[status];
};

export const getProposalStatusLabel = (status: ProposalStatus): string => {
  const labels: Record<ProposalStatus, string> = {
    [ProposalStatus.PENDING]: 'Pending',
    [ProposalStatus.REVIEWED]: 'Reviewed',
    [ProposalStatus.SELECTED]: 'Selected',
    [ProposalStatus.REJECTED]: 'Rejected',
  };
  return labels[status];
};

export const getCurrencySymbol = (currency: Currency): string => {
  const symbols: Record<Currency, string> = {
    [Currency.USD]: '$',
    [Currency.EUR]: '€',
    [Currency.GBP]: '£',
    [Currency.INR]: '₹',
    [Currency.JPY]: '¥',
    [Currency.AUD]: 'A$',
    [Currency.CAD]: 'C$',
  };
  return symbols[currency];
};
