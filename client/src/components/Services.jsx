import React from 'react';

const Services = () => {
  const services = [
    {
      title: "AI Audit",
      description: "Thorough evaluation of your AI systems for compliance, ethics, security, and performance. We identify risks and provide actionable insights to ensure your AI is trustworthy.",
      icon: "🔍"
    },
    {
      title: "AI Automation",
      description: "Custom AI solutions to automate repetitive tasks, optimize workflows, and enhance productivity. From chatbots to complex data processing, we build tools that scale.",
      icon: "⚙️"
    },
    {
      title: "Strategy Consulting",
      description: "Help your business navigate the rapidly evolving AI landscape. We develop tailored roadmaps to integrate AI effectively into your existing operations.",
      icon: "📊"
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-white/60 max-w-xl mx-auto">
            We provide comprehensive AI solutions tailored to meet the unique needs of modern enterprises.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-primary p-8 rounded-2xl border border-white/5 hover:border-secondary/50 transition-all group">
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-secondary transition-colors">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
