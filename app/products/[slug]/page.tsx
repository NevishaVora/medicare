import { notFound } from "next/navigation";

import Container from "@/components/common/Container";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductFeatures from "@/components/product/ProductFeatures";
import InquiryCard from "@/components/product/InquiryCard";
import ProductGrid from "@/components/product/ProductGrid";

const products = [
    {
        id: 1,
        slug: "paracetamol-500mg-tablets",
        name: "Paracetamol 500mg Tablets",
        category: "Tablets",
        description:
            "High-quality Paracetamol tablets manufactured in WHO-GMP certified facilities with advanced pharmaceutical standards.",
        brochure: "/brochures/paracetamol.pdf",
        images: [
            "/Images/products/tablet-1.jpg",
            "/Images/products/tablet-2.jpg",
            "/Images/products/tablet-3.jpg",
            "/Images/products/tablet-4.jpg",
        ],
        specifications: [
            { label: "Dosage Form", value: "Tablet" },
            { label: "Strength", value: "500mg" },
            { label: "Shelf Life", value: "24 Months" },
            { label: "Packaging", value: "10 x 10 Blister" },
            { label: "Storage", value: "Store Below 25°C" },
        ],
        features: [
            "WHO-GMP Certified Manufacturing",
            "Premium Quality Ingredients",
            "Accurate Dosage",
            "Tamper Proof Packaging",
            "Long Shelf Life",
        ],
    },
];

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export default async function ProductDetailsPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;

    const product = products.find((item) => item.slug === slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = products.filter(
        (item) => item.slug !== product.slug
    );

    return (
        <>
            {/* Breadcrumb */}

            <section className="border-b bg-[#F8FBFF] py-6">
                <Container>
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="text-slate-500">Home</span>

                        <span>/</span>

                        <span className="text-slate-500">Products</span>

                        <span>/</span>

                        <span className="font-semibold text-[#0B74D8]">
                            {product.name}
                        </span>
                    </div>
                </Container>
            </section>

            {/* Product */}

            <section className="py-20">
                <Container>
                    <div className="grid gap-16 lg:grid-cols-3">
                        {/* Gallery */}

                        <div>
                            <ProductGallery
                                productName={product.name}
                                images={product.images}
                            />
                        </div>

                        {/* Product Info */}

                        <div>
                            <ProductInfo
                                name={product.name}
                                category={product.category}
                                description={product.description}
                                brochure={product.brochure}
                                features={product.features}
                                specifications={product.specifications}
                            />
                        </div>

                        {/* Sidebar */}

                        <div>
                            <InquiryCard />
                        </div>
                    </div>
                </Container>
            </section>

            {/* Product Features */}

            <ProductFeatures />

            {/* Related Products */}

            {relatedProducts.length > 0 && (
                <section className="py-24">
                    <Container>
                        <div className="mb-14 text-center">
                            <h2 className="text-4xl font-bold text-slate-900">
                                Related Products
                            </h2>

                            <p className="mt-4 text-slate-600">
                                Explore more pharmaceutical products from our portfolio.
                            </p>
                        </div>

                        <ProductGrid
                            products={relatedProducts.map((item) => ({
                                id: item.id,
                                name: item.name,
                                category: item.category,
                                image: item.images[0],
                                slug: item.slug,
                                shortDescription: item.description,
                            }))}
                        />
                    </Container>
                </section>
            )}
        </>
    );
}