import { Card } from "@/components/card/card";
import { useGetUserList } from "./service/query/useGetUserList";
import { CardLoading } from "@/components/card/card-loading";
import { BackDrop } from "@/components/back-droup/back-drop";
import { CreateUser } from "@/components/form/form";

export const Home = () => {
    const { data, isLoading } = useGetUserList();

    return (
        <div className="container max-w-5xl mx-auto py-10">
            <div className="flex justify-end mb-6">
                <CreateUser />
            </div>

            {isLoading ? (
                <div className="relative">
                    <CardLoading />
                    <BackDrop />
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data?.map((item) => (
                        <Card key={item.id} {...item} />
                    ))}
                </div>
            )}
        </div>
    );
};
