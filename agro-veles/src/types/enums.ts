export enum UserMode {
  TRADER = 'trader',
  AGENT = 'agent',
}

export enum TaxMode {
  OSNO = 'osno',
  USN = 'usn',
}

export enum OrderType {
  OFFER = 'offer',
  REQUEST = 'request',
}

export enum OrderStatus {
  ACTIVE = 'active',
  PENDING = 'pending',
  CLOSED = 'closed',
  CANCELLED = 'cancelled',
}

export enum CropType {
  WHEAT = 'wheat',
  CORN = 'corn',
  BARLEY = 'barley',
  SUNFLOWER = 'sunflower',
  SOYBEAN = 'soybean',
  RAPESEED = 'rapeseed',
  PEAS = 'peas',
  OATS = 'oats',
}

export enum ToastType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARNING = 'warning',
  INFO = 'info',
}

export enum SortDirection {
  ASC = 'asc',
  DESC = 'desc',
}
