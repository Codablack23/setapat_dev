/** @format */
"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { SampleContainer } from "./SampleContainer";
import { DesignSampleData, SampleData } from "@/services/Designs";
import { DesignSampleCategory, useDesignSamplesMetadata } from "../../useDesignSample";

type Props = {
  sample_id: string;
  samples: SampleData[];
  category?: string;
};

export default function SamplePageContainer({ sample_id, samples, category }: Props) {
  const { designMetaData, loading } = useDesignSamplesMetadata(
    (category as DesignSampleCategory | undefined) ?? "top-designs"
  );

  // 🧠 Merge design metadata with sample list
  const designSamples = useMemo(() => {
    return samples.map((item) => {
      const metadata = designMetaData?.[item.id];
      return {
        ...item,
        is_liked: metadata?.is_liked ?? item.is_liked,
        is_favourite: metadata?.is_favourite ?? item.is_favourite,
      };
    });
  }, [samples, designMetaData]);

  // 📌 Determine initial index from sample_id
  const initialIndex = useMemo(() => {
    return samples.findIndex((s) => s.id == sample_id) || 0;
  }, [sample_id, samples]);

  const [sampleIndex, setSampleIndex] = useState(initialIndex);

  // 🎯 Current sample
  const sample = designSamples[sampleIndex] ?? designSamples[0];

  // 🔗 Manually update URL without reload
  const updateUrl = useCallback(
    (newIndex: number) => {
      const newSample = samples[newIndex];

      const url = `/samples/${(newSample ?? samples[0])?.id}${category ? `?category=${category}` : ""}`;
      window.history.replaceState(null, "", url);
    },
    [samples, category]
  );

  const goToIndex = useCallback(
    (index: number) => {
      if (index >= 0 && index < samples.length) {
        setSampleIndex(index);
        updateUrl(index);
      }
    },
    [samples.length, updateUrl]
  );

  const next = useCallback(() => {
    if (sampleIndex < samples.length - 1) goToIndex(sampleIndex + 1);
  }, [sampleIndex, goToIndex, samples]);

  const prev = useCallback(() => {
    if (sampleIndex > 0) goToIndex(sampleIndex - 1);
  }, [sampleIndex, goToIndex]);

  const isLast = sampleIndex === samples.length - 1;
  const isFirst = sampleIndex === 0;

  // 🧭 On mount, ensure URL is in sync
  useEffect(() => {
    if (samples[sampleIndex]?.id !== sample_id) {
      updateUrl(sampleIndex);
    }
  }, [sample_id, samples, sampleIndex, updateUrl]);

  // ⌨️ Keyboard navigation (arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        next();
      } else if (e.key === "ArrowLeft") {
        prev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  // 🖼️ Preload next/prev sample images from assetURL
  useEffect(() => {
    const preloadImage = (url?: string) => {
      if (!url) return;
      const img = new Image();
      img.src = url;
    };

    const nextSample = samples[sampleIndex + 1];
    const prevSample = samples[sampleIndex - 1];

    preloadImage(nextSample?.url);
    preloadImage(prevSample?.url);
  }, [sampleIndex, samples]);

  return (
    <SampleContainer
      sample={sample}
      loading={loading}
      onNext={next}
      onPrev={prev}
      isFirst={isFirst}
      isLast={isLast}
    />
  );
}
