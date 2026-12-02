export type VenueType = 'journal' | 'conference';

export type CcfCategory =
  | 'AI'
  | 'SC'
  | 'NW'
  | 'DS'
  | 'SE'
  | 'DB'
  | 'CT'
  | 'CG'
  | 'HI'
  | 'MX';

export type DeadlineMode = 'confirmed' | 'periodic' | 'rolling' | 'tbd';

export type TimezoneMode = 'local' | 'aoe';

export type PeriodicRule =
  | {
      kind: 'monthly';
      day: number;
      time: string;
      tzOffset: string;
      label: string;
    }
  | {
      kind: 'quarterly';
      months: number[];
      day: number;
      time: string;
      tzOffset: string;
      label: string;
    };

export interface SubmissionGuide {
  portalName: string;
  portalUrl: string;
  guidelinesUrl: string;
  reviewModel: string;
  template: string;
  pageLimit: string;
  turnaround: string;
  steps: string[];
  notes: string;
}

export interface Venue {
  id: string;
  shortName: string;
  fullName: string;
  zhName?: string;
  type: VenueType;
  category: CcfCategory;
  ccfRank: 'A';
  publisher: string;
  homepage: string;
  edition?: string;
  deadlineMode: DeadlineMode;
  abstractDeadline?: string;
  paperDeadline?: string;
  deadlineTzLabel?: string;
  periodicRule?: PeriodicRule;
  typicalMonth?: string;
  cycleNote?: string;
  venueDate?: string;
  location?: string;
  submission: SubmissionGuide;
}
