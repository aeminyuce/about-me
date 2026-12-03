import Button from '@ui/Button';
import Box from '@ui/Box';
import Card from '@ui/Card';
import Image from '@ui/Image';
import Item from '@ui/Item';
import ListGroup from '@ui/ListGroup';
import SvgIcon from '@ui/SvgIcon';

// misc
import { useStoreContext } from '@stores/StoreContext';

// assets
import { IconTrophyStar } from '@icon/general/trophy-star';

export default function () {
    const { themeB, api } = useStoreContext();
    const race = api?.home_featured?.race;

    return (
        <Card className={`home-race ui-round ui-shadow ${themeB}`}>
            <Card.Side className='ui-set-relative'>
                <Box as='span' gap={10} className='ui-color-white ui-p-10-v ui-p-20-h ui-m-20 ui-round ui-set-absolute ui-set-b ui-fill-light-200 ui-bg-blur'>
                    <SvgIcon type='js' src={IconTrophyStar} size='lg' />
                    {race?.winner}
                </Box>
                <Image lazy fluid='all' src={race?.img} aspect='landscape' className='ui-round-t' />
            </Card.Side>
            <Card.Side className='ui-color-black-50 ui-p-15 ui-m-3-b'>
                <Item as='p' title={race?.text} className='ui-font-md ui-font-line-2 ui-font-relax'>
                    {race?.text}
                </Item>
            </Card.Side>
            <Card.Side>
                <ListGroup>
                    <ListGroup.List>
                        <ListGroup.Item className='ui-p-15-h'>
                            <Button nostyle href='#'>{race?.url1}</Button>
                        </ListGroup.Item>
                        <ListGroup.Item className='ui-p-15-h'>
                            <Button nostyle href='#'>{race?.url2}</Button>
                        </ListGroup.Item>
                    </ListGroup.List>
                </ListGroup>
            </Card.Side>
            <Card.Side className='ui-p-15'>
                <Button fullWidth className='ui-round ui-fill-dark-100'>
                    {race?.more}
                </Button>
            </Card.Side>
        </Card>
    )
}