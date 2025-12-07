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

export interface StatusConfig {
  label: string;
  color: 'default' | 'primary' | 'warning' | 'success' | 'info' | 'error';
}

export const getRfpStatusConfig = (status: RfpStatus): StatusConfig => {
  const configs: Record<RfpStatus, StatusConfig> = {
    [RfpStatus.DRAFT]: { label: 'Draft', color: 'default' },
    [RfpStatus.AWAITING_RESPONSES]: { label: 'Awaiting Responses', color: 'warning' },
    [RfpStatus.UNDER_REVIEW]: { label: 'Under Review', color: 'info' },
    [RfpStatus.AWARDED]: { label: 'Awarded', color: 'success' },
    [RfpStatus.CLOSED]: { label: 'Closed', color: 'default' },
  };
  return configs[status] || { label: status, color: 'default' };
};

export const getProposalStatusConfig = (status: ProposalStatus): StatusConfig => {
  const configs: Record<ProposalStatus, StatusConfig> = {
    [ProposalStatus.PENDING]: { label: 'Pending', color: 'warning' },
    [ProposalStatus.REVIEWED]: { label: 'Reviewed', color: 'info' },
    [ProposalStatus.SELECTED]: { label: 'Selected', color: 'success' },
    [ProposalStatus.REJECTED]: { label: 'Rejected', color: 'error' },
  };
  return configs[status] || { label: status, color: 'default' };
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
  return symbols[currency] || currency;
};
