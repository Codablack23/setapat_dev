/** @format */

import {
  AttachmentBrief,
  BriefAttachment,
} from "@/app/(home)/design-plan/one-off/interfaces";
import page from "@/app/(home)/error/page";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { ChatData } from "@/services/Chat";
import { DesignSampleData, SampleData } from "@/services/Designs";
import { UsedDiscount, Voucher } from "@/services/Voucher";
import { ChangeEventHandler } from "react";

export interface IconProps {
  height?: string | number;
  width?: string | number;
  fillColor?: string;
  className?: string;
}

export enum DesignExportFormats {
  PNG = "PNG",
  JPEG = "JPEG",
  PDF = "PDF",
  SVG = "SVG",
  AI = "AI",
}

type PartialFormats = Partial<Record<DesignExportFormats, SubmissionFile>>;

export type Submissions = {
  [page: string]: {
    formats: PartialFormats;
    resize?: {
      [page: string]: {
        formats: PartialFormats;
      };
    };
  };
};

export interface SubmissionFile {
  id: string;
  type: "ORDER" | "EDIT";
  page_type: "PAGE" | "RESIZE";
  resize_page?: string;
  export_format: DesignExportFormats;
  page: string;
  file_url: string;
  file_name: string;
  file_size: string;
  file_type: string;
  file_extension: string;
}

export interface Review {
  id: string;
  rating: number;
  message?: string;
  createdAt: string;
}
export interface FileVariant {
  url: string;
  name: string;
  size: number;
}

export interface DesignPage {
  id: string;
  is_default: boolean;
  design_type: string;
  paper_size: string;
  paper_type: string;
  unit: string;
  orientation: "PORTRAIT" | "LANDSCAPE";
  page_number: number;
  page_resizes: ResizeExtraItem[];
  price: number;
  width: number;
  height: number;
}

export interface OrderSubmissions {
  id: string;
  isEdit: boolean;
  design: DesignPage[];
  revisionCount: number;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
  updatedAt: string;
  order_id: string;
}

export interface ResizeExtra {
  id: string;
  baseUnit: string;
  designType: string;
  width: string;
  height: string;
  price: number;
  page: number;
  designPage: number;
  unit: string;
  orientation: string;
}

export interface OrderEdit {
  id: string;
  pages: number[];
  revisions: Record<string, number>;
  status: "IN_PROGRESS" | "COMPLETED" | string;
  resizeExtras: ResizeExtra[];
  completed: boolean;
  amount: number;
  deliveryTime: string;
  createdAt: string;
  updatedAt: string;
  order_id: string;
}

export interface Designer {
  id: string;
  email: string;
  rank: string;
  firstName: string;
  lastName: string;
  gender: string | null;
  [key: string]: any;
}

interface OrderAssignment {
  id: string;
  status: "ACCEPTED" | "PENDING" | "REJECTED" | string;
  createdAt: string;
  updatedAt: string;
  OrderId: string | null;
  DesignerAccountId: string | null;
  order_id: string;
  designer_id: string;
  designer: Designer;
}

export type OrderAssignments = OrderAssignment[];

export interface FileInfo {
  url: string;
  downloadUrl?: string;
  name: string;
  size: number;
  format: string;
}

export interface DesignExtra {
  value: string;
  label: string;
  baseUnit: string;
  width: string;
  height: string;
  price: number;
  page: number;
  id: number;
  unit: string;
  orientation: "landscape" | "portrait";
}

export interface DesignPackageDetails {
  price: {
    A: number;
    B: number;
    C: number;
    D: number;
    A1: number;
  };
  revison: number;
  revisions: number;
  printReady: string;
  print_ready: string;
  format: string;
  quality: string;
  exportResolution: string;
  deliveryTime: number;
  delivery_time: string;
  extraPageDesignTime: number;
}

export interface RevisionPerPage {
  total: number;
  count: number;
  resize?: {
    [page: string]: {
      total: number;
      count: number;
    };
  };
}

export interface RevisionsPerPage {
  [page: string]: RevisionPerPage;
}

export interface ResizeExtraItem {
  id: string;
  design_type: string;
  unit: string;
  page: number;
  price: number;
  width: number;
  height: number;
  order_page: Partial<DesignPage>;
  edit_page?: OrderEditPage;
}

export interface OrderEditPage {
  id: string;
  page: number;
  revisions: number;
  price: number;
  created_at: number;
  order_edit: OrderEdit;
}
export interface OrderEditData {
  id: string;
  status: string;
  delivery_time: number;
  amount: number;
  created_at: string;
  delivery_date: string;
  pages: OrderEditPage[];
}

export interface OrderDetailData {
  id: string;
  design_class: string;
  order_id: string;
  design_brief: string;
  design_package: string;
  type: string;
  design_type: string;
  design_assets: any[];
  design_preferences: any[];
  design_samples: any[];
  discount: Voucher;
  used_discount: UsedDiscount;
  conversation: {
    id: string;
    [key: string]: any;
  };
  status: "PENDING" | "DRAFT" | "IN_PROGRESS" | "COMPLETED" | "EDIT";
  amount: number;
  delivery_time: number;
  confidential: boolean;
  quick_delivery: boolean;
  delivery_date: string;
  delay_time: string;
  started_at: string;
  commenced_at: string | null;
  completed_at: string | null;
  last_edited_at: string | null;
  resize_extras: ResizeExtraItem[];
  order_edits: OrderEditData[];
  order_assignments: OrderAssignment[];
  brief_attachments: AttachmentBrief[];
  pages: DesignPage[];
  submissions: Submissions;
  created_at: string;
  last_submitted_at?: string;
  updated_at: string;
  revisions_per_page?: RevisionsPerPage;
  total_revisions: number;
  active_edit: OrderEditData;
  reviews?: any[];
  receipts?: {
    created_at: string;
    [key: string]: any;
  }[];
}

export interface RevisionCountObject {
  [page: string]: number;
}

export interface EditCountObject {
  [page: string]: number;
}

export interface NewOrderData {
  amount: number;
  designPackage: "basic" | "standard" | "premium";
  designType: string;
  class: string;
  deliveryTime: number;
  confidential: boolean;
  quickDelivery: boolean;
}

export interface NewOrderDesignPackage {
  revisions: number;
  printReady: string;
  format: string[];
  quality: DesignQuality;
  exportResolution: string;
}

export type DesignQuality = "Good" | "Better" | "Best";
export interface NewOrderPageSetUp {
  height: string | number;
  designType: string;
  orientation: Orientation;
  paperType: string;
  price?: number;
  unit: UnitsType;
  width: string | number;
}
export interface PageSetupUpdateData {
  height?: string | number;
  designType?: string;
  orientation?: Orientation;
  paperType?: string;
  unit?: UnitsType;
  width?: string | number;
}

export type Orientation = "portrait" | "landscape";
export type UnitsType = "px" | "cm" | "mm" | "in" | "ft" | "inch";
export type Units = UnitsType[];
export type DesignClassKeys = "A1" | "A" | "B" | "C" | "D";

export interface Dimensions {
  [key: string]: number[];
}

export interface Size {
  label: string;
  slug: string;
  defaultUnit?: UnitsType;
  dimensions: Dimensions;
}

export interface DesignTypeProps {
  designType: DesignType;
  handleSelectDesignType: (type: string) => void;
  togglePopUp: () => void;
}
export interface DesignTypeModalProps {
  togglePopUp: () => void;
  handleSelectDesignType: (type: string) => void;
}

export interface DesignSubType {
  name: string;
  slug: string;
  id: string;
  sizes: Size[];
}

export interface DesignType {
  name: string;
  class: DesignClassKeys;
  units: UnitsType[];
  defaultUnit?: UnitsType;
  slug: string;
  id: string | number;
  subtypes: DesignSubType[];
  sizes: Size[];
  defaultSize: Size;
}
export interface DesignAssets {
  images: string[];
  designSamples: string[];
  preferences: string[];
}
export interface PackageItemProps {
  handleSelect: () => void;
  plan: {
    value: DesignPlanKeys;
    label: string;
  };
  price: number | string;
}

export interface PageSetupPreviewItemProps {
  pageSetup: NewOrderPageSetUp;
  pageNumber: number;
}
export interface PageResizePreviewItemProps {
  border: string;
  pageSetup: DesignPage;
  pageNumber: number;
  designExtras: ResizeExtraItem[];
  handleSelect: (extra: ResizeExtraItem) => void;
}
export interface PageSummaryItemProps {
  pageSetup: DesignPage;
  pageNumber: number;
  pages?: number;
  isA1?: boolean;
}

export interface PageSetupSummaryItemProps {
  bg?: boolean;
  designType: string;
  border?: true;
  isA1?: boolean;
  designPackage: string;
  pages?: number;
  pageNumber: number;
}
export interface PageSetupViewModalProps {
  closeModal: () => void;
}

export interface QuickDelivery {
  quickDelivery: boolean;
  quickDeliveryPrice: number;
  handleSetQuickDelivery: () => void;
}

export interface ListItemProps {
  title: string;
  value: ReactNode;
}

export interface Asset extends File {
  name: string;
  size: number;
  fileURL: string;
  file: File;
  [key: string]: any;
}

export interface MessageBarProps {
  message: string;
  order: OrderDetailData;
  setMessage: (value: string) => void;
  setAsset: (asset: Asset | null) => void;
  asset: Asset | null;
  handleSubmit: () => void;
}

export interface AttachmentModalProps {
  closeModal: () => void;
}

export interface AttachmentButtonProps {
  handleSelect: ChangeEventHandler<HTMLInputElement>;
}
export interface Data {
  [key: string]: any;
}

export interface OrderReceipt {
  id: string;
  pdfUrl: string;
  imageUrl: string;
  isEdit: boolean;
  edit_id: string | null;
  createdAt: string; // or `Date` if you plan to convert it
  updatedAt: string; // or `Date` if you plan to convert it
  order_id: string;
}

export interface SubmissionAttachment {
  pageNumber: number;
  files: {
    [key: string]: FileInfo;
  };
  revisionCount: number;
  revisions: number;
}
export interface ResizeAttachment extends Omit<
  SubmissionAttachment,
  "revisionCount,revisions"
> {
  designPage: number;
}

export interface ChatMessageProps extends ChatData {
  senderRole?: "user" | "designer";
  submissionAttachments?: {
    resize: ResizeAttachment[];
    pageNumber: number;
    designPage?: number;
    isResize?: boolean;
    files: {
      [key: string]: FileInfo;
    };
    revisionCount: number;
    revisions: number;
  }[];
}

export enum NotificationType {
  ORDER = "ORDER",
  PROFILE = "PROFILE",
  DISPUTE = "DISPUTE",
  OTHERS = "OTHERS",
  MESSAGE = "MESSAGE",
}

export interface NotificationData {
  id: string;
  title: string;
  message: string;
  payload: {
    [key: string]: any;
  };
  read: boolean;
  user: string;
  type: NotificationType;
  notification_id: string;
  [key: string]: any;
}
import { ReactNode } from "react";

export interface Package {
  design_samples: Data[];
  plan: string;
  [key: string]: any;
}

export type UseOrderDetailFunction = () => OrderDetailsObject;

export interface Error {
  [key: string]: any;
}
export type ErrorHandle = (error: Error) => void;
export interface AllContent {
  designPackages: {
    basic: Package;
    standard: Package;
    premium: Package;
  };
  sizing: Data;
  designTypes: Data[];
}

interface DropDownDesignType extends Data {
  value: any;
  [key: string]: any;
}
export interface Props {
  content: AllContent;
  currentDesignType: DropDownDesignType;
  currentSize: Data;
  selectSize: (size: Data) => void;
  selectDesignType: (sizing: Data) => void;
}

export interface DSprops {
  plan: "basic" | "standard" | "premium";
}
export interface DesignProp {
  design: Data;
}

export interface ListObject {
  [key: string]: any;
}
export interface DropDownProps {
  title: string;
  active?: ListObject;
  items: Array<ListObject>;
  selectItem: (item: ListObject) => any;
}

export interface DesignSetupProps {
  currentDesignType: Data;
  currentSize: Data;
}

export interface DesignPlanProps {
  plans: Package[];
  currentPlan: Package;
  currentDesignType: Data;
  pageSetup: Data;
  selectPlan: (plan: Package) => () => void;
}

export interface PageSetupProps {
  currentSize: Data;
  currentDesignType: Data;
  content: AllContent;
  selectSize: (size: Data, pages?: string, orientation?: Orientation) => void;
}

type VoidFunction = () => void;
type VoidFunctionWithParams<T> = (params: T) => void;

export interface OrderDetail {
  [key: string]: any;
}

export interface ContextProvider {
  children: ReactNode;
}
export type AddDesignBriefFunction = (onError: ErrorHandle) => Promise<void>;
export type VoidSubmitFormFunction = (onError: ErrorHandle) => Promise<void>;
export interface OrderDetailsObject {
  nextStep: VoidFunction;
  addDesignBrief: AddDesignBriefFunction;
  submitDesignReview: VoidSubmitFormFunction;
  submitting: boolean;
  completedStep: number[];
  goToStep: VoidFunctionWithParams<number>;
  updateDesignExtras: VoidFunctionWithParams<Data[]>;
  updateDesignPreference: VoidFunctionWithParams<string[]>;
  updateDesignUploads: VoidFunctionWithParams<string[]>;
  designBrief: string;
  setDesignBrief: VoidFunctionWithParams<string>;
  updateDesignSamples: VoidFunctionWithParams<string[]>;
  confidential: boolean;
  setConfidential: VoidFunctionWithParams<boolean>;
  step: number;
  loading: boolean;
  orderDetail: OrderDetail | null;
  designExtras: Data[];
  designPreference: string[];
  designSamples: string[];
  designUploads: string[];
  pageSetup: PageSetUp;
}

export interface DesignSample {
  id: number;
  sampleId: string;
  designType: string;
  designPackage: "premium" | "standard" | "basic";
  likes: number;
  assetURL: string;
  category: string;
  [key: string]: any;
}

export interface PageSetUp {
  height: string | number;
  orientation: Orientation;
  designType: string;
  pages: string | number;
  pageNumber: number;
  id: string;
  paperType: string;
  unit: UnitsType;
  page_resizes: ResizeExtra[];
  width: string | number;
}

export interface TDprops {
  design: SampleData;
  openModal?: () => void;
  isLoadingMetadata?: boolean;
}

export interface Favourite {
  id: string;
  designType: string;
  designPackage: "premium" | "basic" | "standard";
  likes: number;
  order: number;
  design_sample_id: string;
  isLiked: boolean;
  isFavourite: boolean;
  assetURL: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  likedUsers: string[];
  [key: string]: any;
}
export interface UserFavourite {
  id: string;
  user_id?: string;
  design_sample_id: string;
  design_samples: Favourite;
  [key: string]: any;
}
export type ResolveFunction = (message?: string) => void;
export type RejectFunction = (error_message?: string) => void;

export type AddFavourite = (
  design: Favourite,
  resolve: ResolveFunction,
  reject: RejectFunction,
) => Promise<void>;
export type RemoveFavourite = (
  id: string,
  resolve: ResolveFunction,
  reject: RejectFunction,
) => Promise<void>;

export interface ContextProvider {
  children: ReactNode;
}
export interface FavouriteContextData {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  loading: boolean;
  favourites: UserFavourite[];
  addFavourite: AddFavourite;
  removeFavourite: RemoveFavourite;
}
