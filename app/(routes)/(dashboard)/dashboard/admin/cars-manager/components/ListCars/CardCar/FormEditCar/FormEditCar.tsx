"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"

import {
    Field,
    FieldContent,    
    FieldError,    
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { formSchema } from "./FormEditCar.form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UploadButton } from "@/utils/uploadthing"
import Image from "next/image"
import { useState } from "react"
import { FormEditCarProps } from "./FormEditCar.types"
import { toast } from "sonner"
import axios from "axios";
import { useRouter } from "next/navigation"

export function FormEditCar(props:FormEditCarProps) {
    const { car, setOpen } = props
    const [photoUploaded,setPhotoUploaded] = useState(false)
    const router = useRouter()

    const defaultValues = {
        name: "",
        cv: "",
        transmission: "",
        people: "",
        photo: "",
        engine: "",
        type: "",
        priceDay: "",
        isPublished: false,
    }

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            ...defaultValues,
            ...car,
        },
    })

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        setOpen(false);//cierra modal
        try {
            await axios.patch(`/api/car/${car.id}/form`,values);
            toast.success("Car edited.", { position: "bottom-right" })
            router.refresh()
        } catch (error) {
            toast.error("Something went wrong.", { position: "bottom-right" })
        }
    }

    const { isValid } = form.formState;

    return (
        <>
            <form id="form-add-car" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div>
                    <Controller
                        name="name"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="form-add-car-name">
                                    Name
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="form-add-car-name"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Tesla Model S Plaid"
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                    <Controller
                        name="cv"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="form-add-car-cv">
                                    Power
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="form-add-car-cv"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="150 CV"
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                    <Controller
                        name="transmission"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field orientation="responsive" data-invalid={fieldState.invalid}>
                                <FieldContent>
                                    <FieldLabel htmlFor="select-transmission">
                                        transmission
                                    </FieldLabel>                                    
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </FieldContent>
                                <Select
                                    name={field.name}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger
                                        id="select-transmission"
                                        aria-invalid={fieldState.invalid}
                                        className="min-w-[120px]"
                                    >
                                        <SelectValue placeholder="Select the type of car" />
                                    </SelectTrigger>
                                    <SelectContent position="item-aligned">
                                        <SelectItem value="manual">Manual</SelectItem>
                                        <SelectItem value="auto">Auto</SelectItem>
                                    </SelectContent>
                                </Select>
                            </Field>
                        )}
                    />
                    <Controller
                        name="people"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field orientation="responsive" data-invalid={fieldState.invalid}>
                                <FieldContent>
                                    <FieldLabel htmlFor="select-people">
                                        people
                                    </FieldLabel>                                    
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </FieldContent>
                                <Select
                                    name={field.name}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger
                                        id="select-people"
                                        aria-invalid={fieldState.invalid}
                                        className="min-w-[120px]"
                                    >
                                        <SelectValue placeholder="Select the quantity of people" />
                                    </SelectTrigger>
                                    <SelectContent position="item-aligned">
                                        <SelectItem value="2">2</SelectItem>
                                        <SelectItem value="4">4</SelectItem>
                                        <SelectItem value="5">5</SelectItem>
                                        <SelectItem value="7">7</SelectItem>
                                    </SelectContent>
                                </Select>
                            </Field>
                        )}
                    />
                    <Controller
                        name="engine"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field orientation="responsive" data-invalid={fieldState.invalid}>
                                <FieldContent>
                                    <FieldLabel htmlFor="select-engine">
                                        engine
                                    </FieldLabel>                                    
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </FieldContent>
                                <Select
                                    name={field.name}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger
                                        id="select-engine"
                                        aria-invalid={fieldState.invalid}
                                        className="min-w-[120px]"
                                    >
                                        <SelectValue placeholder="Select the engine of the car" />
                                    </SelectTrigger>
                                    <SelectContent position="item-aligned">
                                        <SelectItem value="gasoil">gasolina</SelectItem>
                                        <SelectItem value="diesel">Diesel</SelectItem>
                                        <SelectItem value="electric">Eléctrico</SelectItem>
                                        <SelectItem value="hybrid">Híbrido</SelectItem>
                                    </SelectContent>
                                </Select>
                            </Field>
                        )}
                    />
                    <Controller
                        name="type"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field orientation="responsive" data-invalid={fieldState.invalid}>
                                <FieldContent>
                                    <FieldLabel htmlFor="select-type">
                                        engine
                                    </FieldLabel>                                    
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </FieldContent>
                                <Select
                                    name={field.name}
                                    value={field.value}
                                    onValueChange={field.onChange}
                                >
                                    <SelectTrigger
                                        id="select-type"
                                        aria-invalid={fieldState.invalid}
                                        className="min-w-[120px]"
                                    >
                                        <SelectValue placeholder="Select the type of the car" />
                                    </SelectTrigger>
                                    <SelectContent position="item-aligned">
                                        <SelectItem value="sedan">sedán</SelectItem>
                                        <SelectItem value="suv">suv</SelectItem>
                                        <SelectItem value="coupe">coupe</SelectItem>
                                        <SelectItem value="familiar">familiar</SelectItem>
                                        <SelectItem value="luxe">De luxe</SelectItem>
                                    </SelectContent>
                                </Select>
                            </Field>
                        )}
                    />
                    <Controller
                        name="photo"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field orientation="responsive" data-invalid={fieldState.invalid}>
                                <FieldContent>
                                    <FieldLabel>
                                        Photo
                                    </FieldLabel>                                    
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </FieldContent>
                                {
                                    photoUploaded? (
                                        <p className="text-sm">
                                            Image uploaded
                                        </p>
                                    ):(
                                        <UploadButton
                                            className="rounded-lg bg-slate-600/20 text-slate-100 outline-dotted outline-3"
                                            endpoint="photo"
                                            onClientUploadComplete={(res) => {
                                                // Do something with the response
                                                console.log("callback ejecutado", res)

                                                field.onChange(res?.[0].ufsUrl);
                                                setPhotoUploaded(true)
                                                console.log("Files: ", res);                                                
                                            }}
                                            onUploadError={(error: Error) => {
                                                // Do something with the error.
                                                alert(`ERROR! ${error.message}`);
                                            }}
                                        />

                                    )
                                }
                                {field.value && (
                                    <div className="relative w-full h-40 mt-2">
                                        <Image
                                            src={field.value}
                                            alt="preview"
                                            fill
                                            className="object-cover rounded-md"
                                        />
                                    </div>
                                )}
                                                                
                            </Field>
                        )}
                    />
                    <Controller
                        name="priceDay"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="form-priceDay">
                                    priceDay
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="form-priceDay"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="20$"
                                    type="number"
                                />
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                            </Field>
                        )}
                    />
                </div>
                <Button type="submit" form="form-add-car" className="w-full mt-5" disabled={!isValid}>
                    Edit car
                </Button>
            </form>
            
        </>
    )
}
