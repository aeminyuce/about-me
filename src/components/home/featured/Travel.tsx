import Button from '@ui/Button';
import Card from '@ui/Card';
import Carousel from '@ui/Carousel';
import Grid from '@ui/Grid';
import Heading from '@ui/Heading';
import Image from '@ui/Image';
import Item from '@ui/Item';
import SvgIcon from '@ui/SvgIcon';

// misc
import { useStoreContext } from '@stores/StoreContext';

// assets
import { IconAngleLeft } from '@icon/general/angle-left';
import { IconAngleRight } from '@icon/general/angle-right';

export default function () {
    const { themeA, api } = useStoreContext();
    const travel = api?.home_featured?.travel;

    return (
        <Card className={`ui-full-h ui-p-5 ui-round ui-shadow ${themeA}`}>
            <Carousel col={1} slide={5000}>
                <Carousel.Slider className='ui-ease-slow'>

                    <Carousel.Content>
                        <Grid.Template leftSide={500} fluid='sm' className='ui-p-10'>
                            <Grid.Template size={{ cols: 6 }} gap='xs' className='ui-ease-2nd-layout ui-ease-2nd-slow ui-ease-2nd-in-out'>
                                <Grid.Item pos={{ xStart: 1, xEnd: 4 }}>
                                    <Image lazy fluid='all' src={travel?.img1} aspect='landscape' className='ui-round-l ui-no-round-bl ui-bring-back' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 4, xEnd: -1 }}>
                                    <Image lazy fluid='all' src={travel?.img2} aspect='landscape' className='ui-round-r ui-no-round-br ui-bring-front' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 1, xEnd: 3 }}>
                                    <Image lazy fluid='all' src={travel?.img3} aspect='landscape' className='ui-round-l ui-no-round-tl ui-bring-l' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 3, xEnd: 5 }}>
                                    <Image lazy fluid='all' src={travel?.img4} aspect='landscape' className='ui-no-round ui-bring-b' />
                                </Grid.Item>
                                <Grid.Item pos={{ xStart: 5, xEnd: -1 }}>
                                    <Image lazy fluid='all' src={travel?.img5} aspect='landscape' className='ui-round-r ui-no-round-tr ui-bring-r' />
                                </Grid.Item>
                            </Grid.Template>
                            <Item as='div' className='ui-p-10-t ui-xs-items-c ui-ease-slow ui-bring-r'>
                                <Heading as='h3'>{travel?.titleA}</Heading>
                                <Item as='p' className='ui-color-black-50 ui-font-relax ui-font-line-5 ui-m-30-b'>
                                    {travel?.textA}
                                </Item>
                                <Button fluid='xs' className='ui-circle ui-fill-dark-100'>{travel?.textMore}</Button>
                            </Item>
                        </Grid.Template>
                    </Carousel.Content>

                    <Carousel.Content>
                        <Grid.Template leftSide={470} fluid='sm' className='ui-p-10'>
                            <Grid.Template size={{ cols: 3 }} gap='xs' className='ui-ease-1st-layout ui-ease-1st-slow ui-ease-1st-in-out'>
                                <Image lazy fluid='all' src={travel?.avatar1} aspect='square' className='ui-round-l ui-no-round-bl ui-bring-back' />
                                <Image lazy fluid='all' src={travel?.avatar2} aspect='square' className='ui-no-round ui-bring-front' />
                                <Image lazy fluid='all' src={travel?.avatar3} aspect='square' className='ui-round-r ui-no-round-br ui-bring-back' />
                                <Image lazy fluid='all' src={travel?.avatar4} aspect='square' className='ui-round-l ui-no-round-tl ui-bring-front' />
                                <Image lazy fluid='all' src={travel?.avatar5} aspect='square' className='ui-no-round ui-bring-back' />
                                <Image lazy fluid='all' src={travel?.avatar6} aspect='square' className='ui-round-r ui-no-round-tr ui-bring-front' />
                            </Grid.Template>
                            <Item as='div' className='ui-p-10-t ui-xs-items-c ui-ease-slow ui-bring-r'>
                                <Heading as='h3'>{travel?.titleB}</Heading>
                                <Item as='p' className='ui-color-black-50 ui-font-relax ui-font-line-5 ui-m-30-b'>
                                    {travel?.textB}
                                </Item>
                                <Button fluid='xs' className='ui-circle ui-fill-dark-100'>{travel?.textMore}</Button>
                            </Item>
                        </Grid.Template>
                    </Carousel.Content>

                </Carousel.Slider>
                <Carousel.Nav>
                    <Carousel.Prev ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleLeft} />
                    </Carousel.Prev>
                    <Carousel.Dots />
                    <Carousel.Next ghost square className='ui-circle'>
                        <SvgIcon type='js' src={IconAngleRight} />
                    </Carousel.Next>
                </Carousel.Nav>
            </Carousel>
        </Card>
    )
}