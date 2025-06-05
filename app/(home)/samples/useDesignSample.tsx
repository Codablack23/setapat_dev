"use client";

import { useCallback, useEffect, useState } from "react";
import DesignService, { DesignSampleData, DesignSampleMetadata } from '@/services/Designs';
import { useParams, useSearchParams } from "next/navigation";

export default function useDesignSample() {

    const { sample_id } = useParams();
    const [loading, setLoading] = useState(true);
    const [sample, setSample] = useState<DesignSampleData | null>(null);
    const [error, setError] = useState<string | null>(null);

    const getSample = useCallback(async () => {
        if (!sample_id) return;

        setLoading(true);
        setError(null);

        const res = await DesignService.getDesignSample(sample_id.toString());

        if (res?.status === "success" && res.data?.designSample) {
            setSample(res.data.designSample);
        } else {
            setSample(null);
            setError(res?.error_message || "Failed to fetch design sample");
        }

        setLoading(false);
    }, [sample_id]);

    useEffect(() => {
        getSample();
    }, [getSample]);

    return {
        loading,
        sample,
        error,
        refetch: getSample,
    };
}

export type DesignSampleCategory = "design-sample" | "top-designs" | "design-collection"

export function useDesignSamples(category?:DesignSampleCategory) {

    const params = useSearchParams()

    const [loading, setLoading] = useState(true);
    const [samples, setSamples] = useState<DesignSampleData[]>([]);
    const [error, setError] = useState<string | null>(null);


    const getSamples = useCallback(async () => {

        setLoading(true);
        setError(null);

        const res = await DesignService.getDesignSamples({
            category:params.get("category") ?? category,
        });

        if (res?.status === "success" && res.data?.designSamples) {
            setSamples(res.data.designSamples);
        } else {
            setError(res?.error_message || "Failed to fetch design sample");
        }

        setLoading(false);
    }, [params,category]);

    useEffect(() => {
        getSamples();
    }, [getSamples]);

    return {
        loading,
        samples,
        error,
        refetch: getSamples,
        category:params.get("category"),
    };
}
export function useDesignSamplesMetadata(category?:DesignSampleCategory) {

    const [loading, setLoading] = useState(true);
    const [designMetaData, setDesignMetadata] = useState<DesignSampleMetadata>({});
    const [error, setError] = useState<string | null>(null);


    const getSamplesMetadata = useCallback(async () => {

        setLoading(true);
        setError(null);

        const res = await DesignService.getDesignSampleMetadata({
            category,
        });

        if (res?.status === "success" && res.data?.designSamplesMetaData) {
            setDesignMetadata(res.data.designSamplesMetaData);
        } else {
            setError(res?.error_message || "Failed to fetch design sample");
        }

        setLoading(false);
    }, [category]);

    useEffect(() => {
        getSamplesMetadata();
    }, [getSamplesMetadata]);

    return {
        loading,
        designMetaData,
        error,
        refetch: getSamplesMetadata,
    };
}
