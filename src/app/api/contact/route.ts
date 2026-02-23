import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, service, message } = body;

        // Here you would typically send an email using a service like Resend, SendGrid, etc.
        // Example with Resend:
        // const { data, error } = await resend.emails.send({
        //   from: 'Clinic <notifications@luminadental.com>',
        //   to: ['admin@luminadental.com'],
        //   subject: `New Lead: ${name}`,
        //   react: <EmailTemplate ... />,
        // });

        console.log("Contact Form Submission:", { name, email, phone, service, message });

        return NextResponse.json(
            { message: "Thank you for your message. We will contact you soon." },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { message: "There was an error processing your request." },
            { status: 500 }
        );
    }
}
