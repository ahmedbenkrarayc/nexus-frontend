export interface Location {
  country: string;
  city: string;
  longitude: number;
  latitude: number;
}

export interface Campus {
  id?: number;
  name: string;
  timezone: string;
  organizationId?: number;
  organizationName?: string;
  location: Location;
  active: boolean;
}

