import React from 'react'

export default function About() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative py-20 sm:py-32 bg-gradient-to-br from-gray-50 to-orange-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                            About Our Company
                        </h1>
                        <p className="text-xl text-gray-600">
                            We're on a mission to empower teams to build better products faster
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                                Built by developers, for developers
                            </h2>
                            <p className="text-lg text-gray-600 mb-6">
                                Founded in 2020, we started with a simple idea: development tools should be powerful yet intuitive. What began as a small project has grown into a platform trusted by thousands of teams worldwide.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                Our team of passionate developers and designers work tirelessly to create tools that make your workflow smoother, your code cleaner, and your deployments faster.
                            </p>
                            <div className="flex gap-4">
                                <div className="flex-1 p-4 bg-orange-50 rounded-lg border border-orange-200">
                                    <div className="text-3xl font-bold text-orange-600">500+</div>
                                    <div className="text-sm text-gray-600 mt-1">Projects Deployed</div>
                                </div>
                                <div className="flex-1 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                    <div className="text-3xl font-bold text-blue-600">50+</div>
                                    <div className="text-sm text-gray-600 mt-1">Team Members</div>
                                </div>
                                <div className="flex-1 p-4 bg-green-50 rounded-lg border border-green-200">
                                    <div className="text-3xl font-bold text-green-600">99.9%</div>
                                    <div className="text-sm text-gray-600 mt-1">Uptime</div>
                                </div>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                                alt="Team collaboration"
                                className="rounded-2xl shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-lg text-gray-600">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Innovation First</h3>
                            <p className="text-gray-600">
                                We constantly push boundaries to bring you cutting-edge solutions that stay ahead of the curve.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Success</h3>
                            <p className="text-gray-600">
                                Your success is our success. We're committed to providing exceptional support and service.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-lg">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Trust & Security</h3>
                            <p className="text-gray-600">
                                We prioritize your data security and privacy with enterprise-grade protection.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                            Meet Our Team
                        </h2>
                        <p className="text-lg text-gray-600">
                            Talented individuals working together to create something amazing
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Team Member 1 */}
                        <div className="group text-center">
                            <div className="relative mb-6 overflow-hidden rounded-xl">
                                <img
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                                    alt="Team member"
                                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">John Doe</h3>
                            <p className="text-orange-600 font-medium">CEO & Founder</p>
                        </div>

                        {/* Team Member 2 */}
                        <div className="group text-center">
                            <div className="relative mb-6 overflow-hidden rounded-xl">
                                <img
                                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
                                    alt="Team member"
                                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Jane Smith</h3>
                            <p className="text-orange-600 font-medium">CTO</p>
                        </div>

                        {/* Team Member 3 */}
                        <div className="group text-center">
                            <div className="relative mb-6 overflow-hidden rounded-xl">
                                <img
                                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
                                    alt="Team member"
                                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Mike Johnson</h3>
                            <p className="text-orange-600 font-medium">Head of Design</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                        Want to join our team?
                    </h2>
                    <p className="text-xl text-orange-100 mb-8">
                        We're always looking for talented people to join our mission
                    </p>
                    <a
                        href="#"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-orange-600 bg-white rounded-lg hover:bg-gray-100 shadow-xl transition-all duration-200"
                    >
                        View Open Positions
                    </a>
                </div>
            </section>
        </div>
    );
}