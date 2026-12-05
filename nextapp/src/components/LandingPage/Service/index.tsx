import SmoothLink from "@/src/components/ui/link/SmoothLink/SmoothLink";
import AppRegisterIcon from "@/src/components/ui/AppRegisterIcon";
import { getServiceDomains, getServices } from "@/src/lib/api/queries/service";
import "./service.module.css";


const Service = async () => {
    const serviceDomains = await getServiceDomains();
    const services = await getServices();

    return (
        <SmoothLink id="service" className="py-4 md:py-8 dark:bg-background overflow-hidden">
            <div className="max-w-5xl mx-auto px-4 ">
                <h6 className="title font-title font-medium! md:title--center mb-8 text-2xl!">{"service-title"}</h6>
                <div className="md:flex items-center relative">
                    <div className="md:w-1/2 bg-transparent relative z-10">
                        <div className="flex flex-wrap justify-center md:justify-normal gap-4">
                            {serviceDomains.map(domain => (
                                <div key={`rabemarcellin--service-domain-${domain}`}
                                    className="service__domain__item "
                                >{domain}</div>
                            ))}
                        </div>
                        <ul className="pb-20">
                            {services.map(service => (
                                <li key={`rabemarcellin--service-list-item-${service}`} className="service__item">
                                    <AppRegisterIcon name="fa-regCheckCircle" className="text-xs" />
                                    <h3 className="service__item__text">
                                        {service}
                                    </h3>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

        </SmoothLink>
    );
}
export default Service;
