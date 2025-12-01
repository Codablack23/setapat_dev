import { Voucher } from "@/services/Voucher"

import { UnitsType } from "@/app/constants";
import {
	DesignPage,
	OrderDetailData,
	ResizeExtra,
	ResizeExtraItem,
} from "@/lib/interfaces";
import { ReactNode } from "react";
import { SampleData } from "@/services/Designs";

export interface Data {
	[key: string]: any;
}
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
export type Orientation = "portrait" | "landscape";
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
export type BriefAttachmentType = "image" | "audio" | "video" | "document";
export enum BriefAttachmentTypes {
	IMAGE = "IMAGE",
	AUDIO = "AUDIO",
	VIDEO = "VIDEO",
	DOCUMENT = "DOCUMENT",
}
export interface BriefAttachment {
	fileSize: number;
	audioLength?: number;
	type: BriefAttachmentType | BriefAttachmentTypes;
	extension?: string;
	caption?: string;
	name: string;
	fileURL: string;
}
export interface AttachmentBrief {
	file_size: number;
	audio_length?: number;
	type: BriefAttachmentType;
	extension?: string;
	caption?: string;
	name: string;
	file_url: string;
	id: string;
}
export interface ContextProvider {
	children: ReactNode;
}
export type AddDesignBriefFunction = (onError: ErrorHandle)=> Promise<any>
export type VoidSubmitFormFunction = (onError: ErrorHandle)=> Promise<any>
export interface OrderDetailsObject{
  nextStep:VoidFunction,
  addDesignBrief:AddDesignBriefFunction,
  submitDesignReview:VoidSubmitFormFunction
  submitting:boolean,
  quickDeliveryAmount:number,
  completedStep:number[]
  goToStep:VoidFunctionWithParams<number>,
  updateDesignExtras:VoidFunctionWithParams<ResizeExtraItem[]>,
  updateDesignPreference:VoidFunctionWithParams<string[]>,
  updateDesignUploads:VoidFunctionWithParams<string[]>,
  designBrief:string,
  setDesignBrief:VoidFunctionWithParams<string>,
  updateDesignSamples:VoidFunctionWithParams<string[]>,
  confidential:boolean,
  setConfidential:VoidFunctionWithParams<boolean>,
  step:number,
  baseOrderAmount:number,
  amount:number,
  loading:boolean,
  voucher:Voucher| null,
  setVoucher:(voucher:(Voucher | null))=>void
  orderDetail:OrderDetailData | null,
  designExtras:ResizeExtraItem[],
  designPreference:string[],
  designSamples:string[],
  designUploads:string[],
  pageSetup:DesignPage[],
  briefAttachment:BriefAttachment[],
  setBriefAttachment:(value:BriefAttachment[])=>void,
  newOrderId:string | null,
  setNewOrderId:(value:string | null) => void,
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
	pages: string | number;
	pageNumber: number;
	id: string;
	designType: string;
	paperType: string;
	unit: UnitsType;
	width: string | number;
}

export interface TDprops {
	design: Favourite;
}

export interface Favourite {
	id: number;
	sampleId: string;
	designType: string;
	designPackage: "premium" | "basic" | "standard";
	likes: number;
	assetURL: string;
	category: string;
	createdAt: string;
	updatedAt: string;
	likedUsers: string[];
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
	favourites: Favourite[];
	addFavourite: AddFavourite;
	removeFavourite: RemoveFavourite;
}

export interface DesignSamples {
	basic: SampleData[];
	standard: SampleData[];
	premium: SampleData[];
}

export interface DesignSamplesPickerProps {
	closeModal: () => void;
	designSamples: DesignSamples;
}

export interface BriefAttachmentItemProps {
	item: BriefAttachment;
	id: number;
	hideClose?: boolean;
}

export interface BarsProps {
	filled?: boolean;
	playPercent?: number;
	waveLength?: number;
}
