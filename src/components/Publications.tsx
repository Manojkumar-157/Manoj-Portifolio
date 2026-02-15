"use client";

import { Section } from "@/components/ui/section";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Award } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export function Publications() {
    return (
        <Section id="publications" className="bg-muted/50">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold font-heading mb-4">Publications & Patents</h2>
                    <p className="text-muted-foreground max-w-[700px] mx-auto text-lg">
                        Research contributions, patents, and conference papers.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
                {/* Publication 1 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <Card className="border-primary/10 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                        <CardHeader>
                            <div className="flex justify-between items-start gap-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
                                        <Award className="h-4 w-4" />
                                        <span>IEEE Conference Paper</span>
                                    </div>
                                    <CardTitle className="text-xl md:text-2xl leading-tight">
                                        Enhancing Precision Farming Through Web-based Analysis and Advanced Spraying Technology
                                    </CardTitle>
                                    <CardDescription className="text-base mt-2">
                                        2nd International Conference on Sustainable Computing and Smart Systems (ICSCSS 2024). Organized by Hindusthan College of Engineering and Technology, Coimbatore, India.
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-4 md:gap-8 text-sm text-muted-foreground mb-6">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>12-14 July, 2024</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-foreground">Publisher:</span>
                                    <span>IEEE</span>
                                </div>
                            </div>

                            <Button asChild variant="outline" className="gap-2">
                                <Link href="https://ieeexplore.ieee.org/document/10624935" target="_blank">
                                    View Publication
                                    <ExternalLink className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Patent 1 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="border-primary/10 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                        <CardHeader>
                            <div className="flex justify-between items-start gap-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
                                        <Award className="h-4 w-4" />
                                        <span>Patent</span>
                                    </div>
                                    <CardTitle className="text-xl md:text-2xl leading-tight">
                                        WATER AND SOIL HEALTH MONITORING SYSTEM AND METHOD EMPLOYED THEREOF
                                    </CardTitle>
                                    <CardDescription className="text-base mt-2">
                                        Patent Application Number: 202341059713
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-4 md:gap-8 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>Issued: 29 September, 2023</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-foreground">Status:</span>
                                    <span>Published</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </Section>
    );
}
