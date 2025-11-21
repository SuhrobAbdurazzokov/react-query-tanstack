import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import React from "react";
import { Button } from "../ui/button";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { useCreateUser } from "@/pages/home/service/mutation/useCreateUser";
import { Spinner } from "../ui/spinner";
import { useQueryClient } from "@tanstack/react-query";
import { useUpdateUser } from "@/pages/home/service/mutation/useUpdateUser";

const formSchema = z.object({
    name: z.string().min(2).max(50),
    email: z.email(),
    username: z.string().min(2).max(50),
});

interface DefaultValue {
    name?: string;
    email?: string;
    username?: string;
    id?: number;
}

export const CreateUser = (defaultValue: DefaultValue) => {
    const [open, setOpen] = React.useState(false);
    const { mutate, isPending } = useCreateUser();
    const { mutate: update, isPending: updateLoading } = useUpdateUser(
        defaultValue?.id as number
    );

    const client = useQueryClient();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
            email: "",
            name: "",
            ...defaultValue,
        },
    });

    const onSubmit = (data: z.infer<typeof formSchema>) => {
        if (defaultValue?.id) {
            update(data, {
                onSuccess: () => {
                    client.setQueriesData(
                        { queryKey: ["user_list"] },
                        (oldData: DefaultValue[]) => {
                            const result = oldData.map((item) =>
                                item.id === defaultValue.id
                                    ? { ...data, id: defaultValue.id }
                                    : item
                            );
                            return result;
                        }
                    );
                    form.reset();
                    setOpen(false);
                },
                onError: (error) => {
                    form.setError("username", { message: error.message });
                },
            });
        } else {
            mutate(data, {
                onSuccess: () => {
                    client.invalidateQueries({ queryKey: ["user_list"] });
                    form.reset();
                    setOpen(false);
                },
                onError: (error) => {
                    form.setError("username", { message: error.message });
                },
            });
        }
    };

    return (
        <>
            <Button
                className="mt-5 cursor-pointer bg-linear-to-t from-blue-600 to-indigo-600 text-white font-medium shadow hover:opacity-90"
                onClick={() => setOpen(true)}
            >
                {defaultValue.id ? "Edit User" : "Create User"}
            </Button>

            <Dialog onOpenChange={setOpen} open={open}>
                <DialogContent className="p-8 rounded-xl shadow-lg border">
                    <DialogHeader>
                        <DialogTitle className="text-2xl font-semibold">
                            {defaultValue.id
                                ? "Update User"
                                : "Create New User"}
                        </DialogTitle>
                    </DialogHeader>

                    <Form {...form}>
                        <form
                            onSubmit={form.handleSubmit(onSubmit)}
                            className="space-y-5 mt-4"
                        >
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="font-medium">
                                            Name
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Enter full name"
                                                className="h-11"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="font-medium">
                                            Email
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="email@gmail.com"
                                                className="h-11"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="username"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="font-medium">
                                            Username
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="username"
                                                className="h-11"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button
                                className="w-full h-11 text-white font-medium bg-linear-to-r from-indigo-600 to-blue-600 hover:opacity-90"
                                type="submit"
                                disabled={isPending || updateLoading}
                            >
                                {isPending || updateLoading ? <Spinner /> : ""}
                                {defaultValue.id ? "Save Changes" : "Submit"}
                            </Button>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
        </>
    );
};
