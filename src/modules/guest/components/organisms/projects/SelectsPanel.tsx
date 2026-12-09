"use client";
import { Formik, Form } from "formik";
import { useTranslations } from "next-intl";
import { FormValues } from "@/modules/guest/types/projects/types";
import { FilterField } from "../../molecules/projects/FilterField";
import { Button } from "@/shared/components/ui/button";

const initialValues: FormValues = {
    city: "",
    priceRange: "",
    developer: "",
    projectStatus: "",
};

export function SelectsPanel() {
    const t = useTranslations("guest.projects.selectPanel");

    return (
        <div className=" mx-auto w-full max-w-5xl rounded-xl border bg-bg-gold p-7 ">
            <Formik
                initialValues={initialValues}
                onSubmit={(values) => {
                }}
            >
                {({ values, setFieldValue, handleSubmit }) => (
                    <Form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-5 items-center">
                            <FilterField
                                name="city"
                                label={t("city")}
                                placeholder={t("allCities")}
                                value={values.city}
                                onChange={(v) => setFieldValue("city", v)}
                                options={[
                                    { value: "all", label: t("allCities") },
                                ]}
                            />
                            <FilterField
                                name="priceRange"
                                label={t("priceRange")}
                                placeholder={t("anyPrice")}
                                value={values.priceRange}
                                onChange={(v) => setFieldValue("priceRange", v)}
                                options={[{ value: "any", label: t("anyPrice") }]}
                            />
                            <FilterField
                                name="developer"
                                label={t("developer")}
                                placeholder={t("allDevelopers")}
                                value={values.developer}
                                onChange={(v) => setFieldValue("developer", v)}
                                options={[{ value: "all", label: t("allDevelopers") }]}
                            />
                            <FilterField
                                name="projectStatus"
                                label={t("projectStatus")}
                                placeholder={t("all")}
                                value={values.projectStatus}
                                onChange={(v) => setFieldValue("projectStatus", v)}
                                options={[{ value: "all", label: t("all") }]}
                            />
                            <Button type="submit" className="mt-8 rounded-md py-5  text-white text-md font-bold bg-primary ">
                                {t("search")}
                            </Button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
}