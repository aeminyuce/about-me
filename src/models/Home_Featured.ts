export interface UserActivityProps {
    id: string;
    time: string;
    activity: string;
    url: string;
}
export interface PeopleListProps {
    avatar?: string;
    avatarText?: string;
    jobTitle: string;
    description: string;
    url: string;
}
export interface PeopleMoreListProps {
    avatar?: string;
    avatarText?: string;
    jobTitle: string;
}
export interface ReportsListProps {
    name: string;
    percent: string;
    reports: string;
    chartPercent: number;
}

export interface ReportsListGroupProps {
    themeA: string;
    themeB: string;
    list: Record<string, any>;
}

export interface MonthlyChartsProps {
    y1: number[];
    y2: number[];
    index1: number;
    index2: number;
    data: Record<string, any>;
}