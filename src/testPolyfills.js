// react-router 7 needs TextEncoder, which Jest 27's jsdom does not provide.
import { TextDecoder, TextEncoder } from 'util';

Object.assign(global, { TextDecoder, TextEncoder });
