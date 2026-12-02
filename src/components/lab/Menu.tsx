import { Fragment } from 'react';
import { Link, useLocation } from 'react-router';
import Card from '@ui/Card';
import Item from '@ui/Item';
import Listing from '@ui/Listing';

// misc
import { useStoreContext } from '@stores/StoreContext';
import type { LabMenuProps } from '@models/Lab';
import { scrollToHash } from '@helpers/General';
import { clearSpaces } from '@helpers/Lab';

export default function () {
    const { pathname, hash } = useLocation();

    const { api } = useStoreContext();
    const menu = api?.lab?.menu;

    return (
        <Card className='ui-color-black-50 ui-font-md ui-p-15 ui-round ui-shadow ui-hide-md'>
            <Item as='nav' aria-label='Lab page navigation' className='ui-set-sticky'>
                <Listing type='unstyled' space={15} className='lab-menu ui-font-hoverline-2nd ui-theme-yellowOrange ui-sidebar-add-r'>

                    {menu.map((item: LabMenuProps) => {
                        const classes = 'ui-link';

                        const url = `/lab/${item.to}`;
                        const selected = `${pathname.startsWith(url) ? ' ui-text' : ''}`;

                        return (
                            <Listing.Item key={item.to}>
                                <Link to={url} className={classes + selected}>{item.name}</Link><br />

                                {item?.titles?.map((title: string) => {
                                    const titleNoSpace = clearSpaces(title);
                                    const titleSelected = `${hash === '#' + titleNoSpace ? ' ui-text' : ' ui-color-black'}`;

                                    return (
                                        <Fragment key={title}>
                                            {selected &&
                                                <>
                                                <Link to={`${url}#${titleNoSpace}`} className={classes + titleSelected} onClick={() => scrollToHash(titleNoSpace)}>
                                                    {title}
                                                </Link>
                                                <br />
                                                </>
                                            }
                                        </Fragment>
                                    )
                                })}

                            </Listing.Item>
                        )
                    })}

                </Listing>
            </Item>
        </Card>
    )
}