import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

// The open project lives in the address (?obra=slug): it can be shared, and the
// phone's back button closes the sheet instead of leaving the page.
export const useProjectSheet = (slug) => {
    const [searchParams] = useSearchParams();
    const { state } = useLocation();
    const navigate = useNavigate();

    const withProject = (value) => {
        const next = new URLSearchParams(searchParams);
        if (value) next.set('obra', value);
        else next.delete('obra');
        const query = next.toString();
        return query ? `?${query}` : '';
    };

    const open = () => navigate({ search: withProject(slug) }, { state: { openedHere: true }, preventScrollReset: true });

    const close = () => {
        if (state?.openedHere) navigate(-1);
        else navigate({ search: withProject(null) }, { replace: true, preventScrollReset: true });
    };

    return {
        isOpen: searchParams.get('obra') === slug,
        open,
        close,
        shareUrl: `${window.location.origin}/portfolio?obra=${slug}`,
    };
};
