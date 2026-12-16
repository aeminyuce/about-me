import { lazy, Suspense } from 'react';
import { useLocation } from 'react-router';
import Button from '@ui/Button';
import Grid from '@ui/Grid';
import HeaderSticky from '@ui/HeaderSticky';
import SvgIcon from '@ui/SvgIcon';

// misc
const HeaderRightSidebar = lazy(() => import('./HeaderRightSidebar'));

import { useStoreContext } from '@stores/StoreContext';
import HeaderLeftSidebar from './HeaderLeftSidebar';
import HeaderSkeleton from '@skeleton/Header';
import GetInTouchModal from './GetInTouchModal';
import HeaderLinks from './HeaderLinks';
import SocialLinks from './SocialLinks';
import ToggleDarkMode from './ToggleDarkMode';

// assets
import { IconBarsLeft } from '@icon/general/bars-left';
import { IconBarsRight } from '@icon/general/bars-right';

export default function () {
    const { pathname } = useLocation();
    const { api } = useStoreContext();

    if (!api?.header) return <HeaderSkeleton />
    const showRightSidebar = pathname.startsWith('/lab');

    return (
        <>
        <HeaderSticky hideOnScroll aria-label='Main site header' className='ui-p-10' dataClasses='ui-shadow ui-bg-blur'>
            <Grid.Template rightSide={262}>

                <Button square ghost title='Toggle Nav' className='ui-sidebar-show-l ui-round ui-shown-md ui-mirror-rtl'>
                    <SvgIcon type='js' src={IconBarsLeft} opacity='no' />
                </Button>

                <HeaderLinks />

                <Button.Wrapper as='span' gap={2} ease='1st' alignItems='r' className='ui-items-r ui-icons-no-opacity ui-round-1st'>
                    <SocialLinks />
                    <ToggleDarkMode />

                    {showRightSidebar &&
                        <Button square ghost title='Toggle Menu' className='ui-sidebar-show-r ui-items-c ui-round ui-shown-md ui-mirror-rtl'>
                            <SvgIcon type='js' src={IconBarsRight} opacity='no' />
                        </Button>
                    }
                </Button.Wrapper>

            </Grid.Template>
            <GetInTouchModal />
        </HeaderSticky>

        <HeaderLeftSidebar />
        {showRightSidebar &&
            <Suspense>
                <HeaderRightSidebar />
            </Suspense>
        }
        </>
    )
}