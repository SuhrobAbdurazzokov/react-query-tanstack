import { useParams } from "react-router-dom";
import { useUser } from "./service/query/useUser";

export const ProductDetail = () => {
    const { id } = useParams();
    const { data, isLoading, isError } = useUser(id as string);

    if (isError) {
        return (
            <div className="container max-w-4xl mx-auto py-20 text-center">
                <h1 className="text-5xl font-bold text-red-600">
                    User not found
                </h1>
                <p className="text-gray-500 mt-3 text-lg">
                    The user you are looking for does not exist.
                </p>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="container flex justify-center items-center h-64">
                <h2 className="text-2xl animate-pulse">Loading...</h2>
            </div>
        );
    }

    return (
        <div className="container max-w-4xl mx-auto py-14">
            <div className="bg-white rounded-xl shadow p-8 border">
                <h2 className="text-3xl font-semibold">{data?.name}</h2>
                <p className="text-xl mt-2 text-gray-700">{data?.email}</p>
            </div>
        </div>
    );
};
