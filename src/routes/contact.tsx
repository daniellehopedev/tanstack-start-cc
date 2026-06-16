import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{ title: "Contact Us | Agent Skills" },
			{ name: "description", content: "Get in touch with us or work with us." },
		],
	}),
});

function RouteComponent() {
	return <div>Hello "/contact"!</div>;
}
