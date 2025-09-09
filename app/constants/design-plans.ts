/** @format */

import { DesignQuality } from "@/lib/interfaces";
interface DesignPlan {
	price: {
		[key: string]: number;
	};
	revison: number;
	printReady: string;
	format: string[];
	quality: DesignQuality;
	exportResolution: string;
	deliveryTime: number;
	extraPageDesignTime: number;
}

export interface DesignPlans {
	basic: DesignPlan;
	standard: DesignPlan;
	premium: DesignPlan;
}

export type DesignPlanKeys = "basic" | "standard" | "premium";

export const designPlans: DesignPlans = {
	basic: {
		price: { A: 5000, B: 7500, C: 10000, D: 20000, A1: 3500 },
		revison: 2,
		printReady: "Yes (PDF)",
		format: ["JPEG", "PNG"],
		quality: "Good",
		exportResolution: "150MB",
		deliveryTime: 24,
		extraPageDesignTime: 3,
	},
	standard: {
		price: { A: 7500, B: 11250, C: 15000, D: 30000, A1: 5250 },
		revison: 3,
		printReady: "Yes (PDF)",
		format: ["JPEG", "PNG", "AI"],
		quality: "Better",
		exportResolution: "200MB",
		deliveryTime: 21,
		extraPageDesignTime: 3,
	},
	premium: {
		price: { A: 22500, B: 33750, C: 45000, D: 90000, A1: 15750 },
		revison: 4,
		printReady: "Yes (PDF)",
		format: ["JPEG", "PNG", "AI", "SVG"],
		quality: "Best",
		exportResolution: "300MB",
		deliveryTime: 18,
		extraPageDesignTime: 3,
	},
};
