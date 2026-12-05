import Grid from '@ui/Grid';
import Item from '@ui/Item';

// misc
import { useStoreContext } from '@stores/StoreContext';
import { Title, SubTitle } from '@components/lab/IntroTitles';
import { LeadText, Paragraphs } from '@components/lab/IntroTexts';
import MyAvatar from '@components/common/MyAvatar';
import IntroImages from '@components/lab/IntroImages';

export default function () {
    const { api } = useStoreContext();
    const intro = api?.lab?.intro;

    return (
        <Grid.Template lg={{ cols: 8 }}>
            <Grid.Item lg={{ xStart: 2, xEnd: 8 }} className='ui-items-c ui-p-30-v'>

                {intro?.title &&
                    <>
                    <MyAvatar />
                    <Title />
                    </>
                }

                {intro?.subTitle && <SubTitle />}
                {intro?.images && <IntroImages />}

                <Item as='div' className='ui-m-30-h ui-sm-no-m'>
                    {intro?.leadText && <LeadText />}
                    {(intro?.textPart1 || intro?.textPart2 || intro?.textPart3) && <Paragraphs />}
                </Item>

            </Grid.Item>
        </Grid.Template>
    )
}