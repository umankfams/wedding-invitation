
import { InvitationTemplate } from '@/components/templates/InvitationTemplate';

// This is now a Server Component
export default function InvitationPage({ params }: { params: { slug: string } }) {
    const { slug } = params;

    // We pass the slug to a Client Component that will handle the logic
    return <InvitationTemplate slug={slug} />;
}
