import * as React from "react";

type ScreenshotProps = {
    alt: string;
    name: string;
};

const Screenshot: React.FC<ScreenshotProps> = ({ alt, name }) => (
    <img
        className="my-3 h-auto w-full rounded-xl border border-[var(--color-muted)]/60"
        src={`/disposito/${name}.png`}
        alt={alt}
        width={2005}
        height={1321}
        loading="lazy"
    />
);

const Disposito: React.FC = () => {
    return (
        <article className="flex flex-col gap-5 text-[15px] leading-relaxed text-[var(--color-fg)]/90">
            <header className="mb-2 flex flex-col gap-3">
                <p className="text-xs font-semibold tracking-[0.3em] text-[var(--color-muted)] uppercase">
                    Product adventures
                </p>
                <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                    Disposito
                </h1>
            </header>

            <p>
                Remember disposable cameras? Those little plastic things that
                you would find on the tables at a wedding: 27 shots, no screen,
                no delete button, and absolutely no idea what you took until
                someone had the film developed. Half of the photos were blurry,
                the other half had a thumb in them, and somehow they were still
                the best ones of the entire event.
            </p>
            <p>
                Fast forward to today: every guest has a far better camera in
                their pocket, everyone takes a hundred photos, and … nobody ever
                gets to see them. Some would create a group chat, although good
                luck finding a photo between 50 "congratulations" messages. Some
                would share a folder, if only someone could find the link again.
                So basically, most of those photos live and die on the phone
                that took them … the pain.
            </p>
            <p>
                Introducing … well … Disposito 😅 — a digital disposable camera
                that I created for weddings, parties, festivals, or basically
                any event where people take photos and then forget to share
                them.
            </p>
            <Screenshot
                name="home"
                alt="The landing page of Disposito, with a drawing of a disposable camera and the words: One camera, shared by everyone."
            />
            <p>
                The idea is simple: one camera, shared by everyone. Your guests
                take the pictures, and you develop the film. In practice, it
                goes like this:
            </p>

            <ol className="ml-5 list-decimal space-y-1.5 marker:text-[var(--color-muted)]">
                <li>
                    An admin (most probably you) creates an event.
                    <Screenshot
                        name="new-event"
                        alt="The form to create an event, with its name, description, dates, shots per person, and whether it is published."
                    />
                </li>
                <li>
                    The guests sign up and upload their photos and videos to it.
                    At this point, they only see their own.
                </li>
                <li>
                    The admin goes through everything and approves what is worth
                    sharing. The thumbs can stay out of it.
                </li>
                <li>
                    Whatever is approved can be viewed and downloaded by
                    everyone, right from the browser.
                    <Screenshot
                        name="photo"
                        alt="A shared photo taking up the whole page, with a button to download it."
                    />
                </li>
            </ol>

            <p>
                That's really just it. But of course, that's only the basics.
                Admins can also:
            </p>

            <ol className="ml-5 list-decimal space-y-1.5 marker:text-[var(--color-muted)]">
                <li>
                    Limit the number of shots per person, just like the real
                    thing (except that deleting a photo gives you the shot back,
                    I'm not that cruel).
                </li>
                <li>
                    Keep an event as a draft, so that nobody sees it before it
                    is ready.
                    <Screenshot
                        name="events"
                        alt="The list of events, sorted into happening now, coming up and past. One of them is marked as a draft."
                    />
                </li>
                <li>
                    Select a bunch of photos and approve, delete or stop sharing
                    them in one go, because nobody wants to do that 200 times.
                </li>
                <li>
                    Switch to guest at any time and upload their own photos.
                    Organisers deserve to take blurry pictures too 😎
                </li>
            </ol>

            <p>
                And for everyone, guests included: select the photos that you
                like, and download them all as a single zip file.
            </p>
            <Screenshot
                name="event"
                alt="The page of an event as a guest, with a box to upload photos, and a gallery where photos can be selected and downloaded."
            />
            <p>
                Now, for my fellow geeks. Unlike BatchieTab, this one was not
                completed in 1 day, it took me a bit more than 2 weeks. The API
                is made with ASP.NET Core on .NET 11, the website with Blazor,
                and the data sits in PostgreSQL. Full disclosure: the Blazor
                project has been vibe-coded from start to finish 🙈. Its pages
                are entirely rendered on the server, with only a pinch of
                JavaScript where there was no way around it, and Bootstrap 6 on
                top (yes, the alpha, I like to live dangerously). Everything
                runs in Docker, meaning that the whole application, database
                included, starts with one command:
            </p>
            <pre className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm">
                <code>docker compose up -d --build</code>
            </pre>
            <p>
                The code is on the project's{" "}
                <a
                    className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-border)] decoration-2 underline-offset-4 transition-colors hover:decoration-[var(--color-fg)]"
                    target="_blank"
                    rel="noreferrer"
                    href="https://github.com/ihsaro/disposito"
                >
                    GitHub page
                </a>
                , along with the steps to run it on Windows, macOS and Linux.
            </p>
            <p>
                My favourite part has to be the zip file though. It is created
                while you are downloading it, so there is nothing to prepare
                beforehand, nothing to clean up afterwards, and the server
                doesn't choke on it when someone decides to download the entire
                wedding.
            </p>

            <div className="rounded-xl border-l-2 border-[var(--color-fg)] bg-[var(--color-surface)] p-4 text-sm">
                <p className="font-semibold">A last, but very important note</p>
                <p className="mt-1 text-[var(--color-muted)]">
                    DO NOT cancel your photographer just yet. At the time of
                    writing, Disposito is not hosted anywhere. There are still a
                    few things to take care of before it can be trusted with a
                    real event: the production Docker setup is there and I
                    tested it locally, but it has yet to be tested on an actual
                    production server, and we all know how "it works on my
                    machine" usually ends. If something is not working properly,
                    please contact me via{" "}
                    <a
                        className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-border)] decoration-2 underline-offset-4 transition-colors hover:decoration-[var(--color-fg)]"
                        target="_blank"
                        rel="noreferrer"
                        href="https://www.linkedin.com/in/muhammad-idjaz-ali-hossanee-5b5913167"
                    >
                        LinkedIn
                    </a>
                    .
                </p>
            </div>

            <p>
                If you like the idea, have a feature in mind, or simply an event
                coming up and a lot of courage, do not hesitate to contact me
                via{" "}
                <a
                    className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-border)] decoration-2 underline-offset-4 transition-colors hover:decoration-[var(--color-fg)]"
                    target="_blank"
                    rel="noreferrer"
                    href="https://www.linkedin.com/in/muhammad-idjaz-ali-hossanee-5b5913167"
                >
                    LinkedIn
                </a>
                , it would be my pleasure to talk about it 😊
            </p>
        </article>
    );
};

export default Disposito;
