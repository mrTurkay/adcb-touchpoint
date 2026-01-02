import { CampaignConfig } from '@/types/campaign.types';
import {
  touchpointsMaxCampaign,
  getTouchpointsMaxCampaign,
} from './touchpoints-max';

// Campaign factory functions that accept dictionary for translations
const campaignFactories: Record<
  string,
  (dict: Record<string, string>) => CampaignConfig
> = {
  'touchpoints-max': getTouchpointsMaxCampaign,
};

// Register all campaigns here (default English)
export const campaigns: Record<string, CampaignConfig> = {
  'touchpoints-max': touchpointsMaxCampaign,
};

// Get campaign with translations
export function getCampaignBySlug(
  slug: string,
  dict?: Record<string, string>
): CampaignConfig | undefined {
  if (dict && campaignFactories[slug]) {
    return campaignFactories[slug](dict);
  }
  return campaigns[slug];
}

export function getActiveCampaigns(): CampaignConfig[] {
  const now = new Date();

  return Object.values(campaigns).filter(campaign => {
    if (!campaign.active) return false;

    if (campaign.startDate && new Date(campaign.startDate) > now) return false;
    if (campaign.endDate && new Date(campaign.endDate) < now) return false;

    return true;
  });
}

export function getAllCampaignSlugs(): string[] {
  return Object.keys(campaigns);
}
