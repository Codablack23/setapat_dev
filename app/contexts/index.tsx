// contextUtils.tsx
"use client"
import { ReactNode } from "react";
import { contextProviders } from "./providers";

export interface ContextProvider {
  children: ReactNode;
}

export type ProviderFunction = (props: ContextProvider) => JSX.Element;

/**
 * Wraps children with a single provider.
 */
const withProvider = (children: ReactNode, provider: ProviderFunction): JSX.Element =>
  provider({ children });

/**
 * Composes multiple providers around the children.
 * The providers are applied from last to first.
 */
const providerComposer = (providers: ProviderFunction[], children: ReactNode) =>(
  providers.reduceRight((acc, provider) => withProvider(acc, provider), children)
)


export const WithAppProvider = (props:ContextProvider) => providerComposer(contextProviders, props.children);