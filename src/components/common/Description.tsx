import { ComponentProps } from 'react';
import Item from '@ui/Item';

export default function (props: ComponentProps<'p'>) {
    const { children } = props;

    return (
        <Item as='p' className='description ui-color-black-50 ui-font-lg ui-font-relax ui-m-10-b'>
            {children}
        </Item>
    )
}
