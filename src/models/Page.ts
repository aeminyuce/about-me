import { ReactNode, ReactEventHandler, ElementType } from 'react';

// Storages
export interface SetStorageProps {
	name: string;
	value: string;
	jsonData?: boolean;
}

export interface GetStorageProps {
	name: string;
	jsonData?: boolean;
	initialData?: string,
}

// Store Context
export interface StoreContextProps {
    themeA: string;
    themeB: string;
    setThemeA(name: string): string;
    setThemeB(name: string): string;
    api: Record<string, any>;
}

export interface StoreProviderProps {
    children: ReactNode;
    initialValue: Record<string, any>;
}

// Page Title
export interface PageTitleProps {
    children: ReactNode;
    title: string;
}

// Header
export interface HeaderLinksProps {
    name: string;
    to: string;
    modal: boolean;
}

export interface SocialLinksProps {
    title: string;
    url: string;
    icon: ElementType;
}

// Description
export interface DescriptionProps {
    children: ReactNode;
}

// Preview
export interface PreviewProps {
    children: ReactNode;
    playPos?: 'tl' | 'tr' | 'br' | 'bl';
    play?: ReactEventHandler;
    className?: string;
}

// Code Panel
export interface CodePanelProps {
    children: ReactNode;
    id?: string;
    type: 'js' | 'react' | 'css';
}