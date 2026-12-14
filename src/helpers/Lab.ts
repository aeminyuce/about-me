import { useStoreContext } from '@stores/StoreContext';

// returns a random theme type
type RandomTheme = 'success' | 'warning' | 'danger';

export const themeRandomizer = () => {
    const types: RandomTheme[] = ['success', 'warning', 'danger'];
    return types[Math.floor(Math.random() * types.length)];
}

// clear string spaces
export const clearSpaces = (text: string) => {
    return text ? text.replace(/[\s+]/g, '') : '';
}

// get menu headings from lab menu
export const headings = (pageName: string) => {
    const { api } = useStoreContext();
    const menu = api?.lab?.menu;

    const menuItems = menu?.find((item: { to: string, name: string, titles: string }) => item.to === pageName);
    let titleHashes = menuItems?.titles?.map((item: string) => clearSpaces(item), '') || [];

    return {
        h1: menuItems?.name || '',
        h3: menuItems?.titles || [],
        hash: titleHashes,
    }
}