import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-primary">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">About NEXAI</h2>
            <p className="text-white/60 text-lg mb-6 leading-relaxed">
              Founded on the principles of innovation and integrity, NEXAI is a leader in AI governance and automation. Our mission is to help organizations harness the power of artificial intelligence safely and effectively.
            </p>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              With a team of expert data scientists and security analysts, we bridge the gap between complex technology and business results. Whether you're just starting your AI journey or looking to optimize existing systems, NEXAI is your trusted partner.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-2xl font-bold text-secondary mb-1">50+</h4>
                <p className="text-white/40 text-sm">Projects Completed</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-secondary mb-1">24/7</h4>
                <p className="text-white/40 text-sm">Support & Monitoring</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 bg-secondary/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-slate-800 p-8 rounded-2xl border border-white/10">
                <div className="space-y-4">
                  <div className="h-2 w-20 bg-secondary rounded"></div>
                  <div className="h-4 w-full bg-white/5 rounded"></div>
                  <div className="h-4 w-5/6 bg-white/5 rounded"></div>
                  <div className="h-4 w-4/6 bg-white/5 rounded"></div>
                  <div className="pt-4 flex gap-2">
                    <div className="h-8 w-8 rounded-full bg-accent/20 border border-accent/40"></div>
                    <div className="h-8 w-24 rounded-lg bg-white/5 border border-white/10"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
